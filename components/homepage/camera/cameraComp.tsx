import {CardType} from '../../../lib/types/card';
import {CameraType, CameraView, useCameraPermissions} from 'expo-camera';
import {useRef, useState} from 'react';
import {TouchableOpacity, View} from 'react-native';
import {ThemedText} from "../../themed-text";
import {Camera} from './camera';
import {styles} from "./cameraComp-styles";
import {CameraRedo} from "./cameraRedo";
import {useAuth} from "@/app/(auth)/authContext";
import { ActivityIndicator } from "react-native";
import { Image } from 'react-native';
import * as ImageManipulator from 'expo-image-manipulator';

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

    const cameraRef = useRef<CameraView | null>(null);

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
            const response = await fetch(`${backendBase}/v1/scan`, {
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
                        backgroundColor: "rgba(0,0,0,0.5)",
                    }}
                >
                    <ActivityIndicator size="large" color="#fff" />
                </View>
            )}

        </View>
    );
}