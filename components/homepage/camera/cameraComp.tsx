import { useAuth } from "@/app/(auth)/authContext";
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import * as ImageManipulator from 'expo-image-manipulator';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, Easing, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { CardType } from '../../../lib/types/card';
import { ThemedText } from "../../themed-text";
import { Camera } from './camera';
import { CameraRedo } from "./cameraRedo";

const loadingMessages = [
    "Analysiere dein Fundstück ...",
    "Durchsuche den Omnidex ...",
    "Vergleiche Formen und Muster ...",
    "Erstelle deine neue Karte ...",
    "Fast fertig, nur noch ein bisschen Magie ...",
    "Identifiziere Kategorien und Merkmale ...",
];

type CameraCompProps = {
    onReturn: (withPreview?: boolean) => void;
    setCardData: (card: CardType) => void;
};

export function CameraComp({onReturn, setCardData}: CameraCompProps) {

    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setFacing] = useState<CameraType>('back');
    const [photoUri, setPhotoUri] = useState<string | null>(null);
    const backendBase = process.env.EXPO_PUBLIC_BACKEND_URL;
    const {userId, accessToken, loginWithRefreshToken} = useAuth();
    const [card, setCard] = useState<CardType | null>(null);
    const [loading, setLoading] = useState(false);
    const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
    const messageOpacity = useRef(new Animated.Value(1)).current;
    const popupScale = useRef(new Animated.Value(0.96)).current;

    const cameraRef = useRef<CameraView | null>(null);

    useEffect(() => {
        if (!loading) {
            setLoadingMessageIndex(0);
            messageOpacity.setValue(1);
            popupScale.setValue(0.96);
            return;
        }

        Animated.spring(popupScale, {
            toValue: 1,
            friction: 6,
            tension: 70,
            useNativeDriver: true,
        }).start();

        const interval = setInterval(() => {
            Animated.sequence([
                Animated.timing(messageOpacity, {
                    toValue: 0,
                    duration: 350,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(messageOpacity, {
                    toValue: 1,
                    duration: 450,
                    easing: Easing.in(Easing.ease),
                    useNativeDriver: true,
                }),
            ]).start();

            setTimeout(() => {
                setLoadingMessageIndex(current => (current + 1) % loadingMessages.length);
            }, 350);
        }, 3000 + Math.random() * 1000);

        return () => clearInterval(interval);
    }, [loading, messageOpacity, popupScale]);

    if (!permission) {
        return;
    }

    if (!permission.granted) {
        return (
            <View style={styles.componentContainer}>
                <TouchableOpacity
                    style={styles.permissionButton}
                    onPress={requestPermission}
                >
                    <ThemedText>Kamera erlauben</ThemedText>
                </TouchableOpacity>
            </View>
        );
    }

    const takePicture = async () => {
        if (!cameraRef.current) return;

        const photo = await cameraRef.current.takePictureAsync();

        setPhotoUri(photo.uri);

        console.log(photo);
    };

    const retakePicture = () => {
        setPhotoUri(null);
    };

    const confirmPicture = async () => {
        console.log('Foto bestätigt:', photoUri);
        if (!photoUri) return;

        setLoading(true);

        const getScaledImage = async (uri: string) => {
            return new Promise<{ width: number; height: number }>((resolve, reject) => {
                Image.getSize(uri, (width, height) => {
                    resolve({ width, height });
                }, reject);
            });
        };

        const { width, height } = await getScaledImage(photoUri);

        const manipulated = await ImageManipulator.manipulateAsync(
            photoUri,
            [
                {
                    resize: {
                        width: width * 0.6,
                        height: height * 0.6,
                    },
                },
            ],
            {
                compress: 0.9,
                format: ImageManipulator.SaveFormat.JPEG,
                base64: true,
            }
        );

        console.log(manipulated.base64?.slice(0, 100));

        try {
            const response = await fetch(`${backendBase}/v1/scans`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    image: `data:image/jpeg;base64,${manipulated.base64}`,
                }),
            });
            if (!response.ok) {
                console.log("Error fetching card data:", response.status);
                console.log("Error fetching card data:", response.json());
                await loginWithRefreshToken();
                throw new Error("Failed to fetch card data");
            }
            const res = await response.json()
            const newCard = {
                id: res.id,
                name: res.label,
                number: res.id,
                category: res.category.toLowerCase(),
                description: res.card_summary,
                img: res.image_reference,
            };

            console.log(newCard);

            setCard(newCard);
            setCardData(newCard);
            setPhotoUri(null);
            onReturn(true);

        } catch (error) {
            console.error("Error fetching card data:", error);
        } finally {
            setLoading(false);
        }
    };

    const exitCam = () => {
        onReturn(false)
    }

    return (
        <View style={styles.componentContainer}>

            {photoUri ? (
                <CameraRedo
                    photoUri={photoUri}
                    onRetake={retakePicture}
                    onConfirm={confirmPicture}
                    onReturn={exitCam}
                />
            ) : (
                <Camera
                    cameraRef={cameraRef}
                    facing={facing}
                    onReturn={exitCam}
                    onTakePicture={takePicture}
                    onSwitchCamera={() =>
                        setFacing(current =>
                            current === "back" ? "front" : "back"
                        )
                    }
                />
            )}

            {loading && (
                <View
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        justifyContent: "center",
                        alignItems: "center",
                        backgroundColor: "rgba(0,0,0,0.58)",
                        paddingHorizontal: 28,
                    }}
                >
                    <Animated.View
                        style={{
                            width: "100%",
                            maxWidth: 330,
                            borderRadius: 28,
                            paddingVertical: 28,
                            paddingHorizontal: 22,
                            alignItems: "center",
                            backgroundColor: "rgba(255,255,255,0.94)",
                            shadowColor: "#000",
                            shadowOffset: {
                                width: 0,
                                height: 10,
                            },
                            shadowOpacity: 0.24,
                            shadowRadius: 18,
                            elevation: 10,
                            transform: [{scale: popupScale}],
                        }}
                    >
                        <View
                            style={{
                                width: 70,
                                height: 70,
                                borderRadius: 35,
                                justifyContent: "center",
                                alignItems: "center",
                                marginBottom: 18,
                                backgroundColor: "#91cacf",
                            }}
                        >
                            <ActivityIndicator size="large" color="#ffffff" />
                        </View>

                        <Animated.View style={{opacity: messageOpacity}}>
                            <ThemedText
                                style={{
                                    textAlign: "center",
                                    fontSize: 18,
                                    fontWeight: "800",
                                    color: "#24343d",
                                    marginBottom: 8,
                                }}
                            >
                                {loadingMessages[loadingMessageIndex]}
                            </ThemedText>
                        </Animated.View>

                        <ThemedText
                            style={{
                                textAlign: "center",
                                fontSize: 13,
                                color: "#667780",
                                lineHeight: 19,
                            }}
                        >
                            Dein Bild wird verarbeitet. Du kannst gerne in deine Collection schauen oder die App minimieren!
                        </ThemedText>
                    </Animated.View>
                </View>
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    componentContainer: {
            width: "100%",
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
        },
        permissionButton: {
            height: 75,
            width: 200,
            backgroundColor: 'white',
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 30,
        }
});