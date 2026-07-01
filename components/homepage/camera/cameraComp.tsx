import { CardType } from '@/app/types/card';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { Camera } from './camera';
import { styles } from "./camera-styles";
import { CameraRedo } from "./cameraRedo";

import ScrollView = Animated.ScrollView;

type CameraCompProps = {
    onReturn: (withPreview?: boolean) => void;
    setCardData: (card: CardType) => void;
};

export function CameraComp({ onReturn, setCardData }: CameraCompProps) {

    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setFacing] = useState<CameraType>('back');
    const [photoUri, setPhotoUri] = useState<string | null>(null);

    const cameraRef = useRef<CameraView | null>(null);

    if (!permission) {
        return;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <TouchableOpacity
                    style={styles.mainButton}
                    onPress={requestPermission}
                >
                    <Text>Kamera erlauben</Text>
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

    const confirmPicture = () => {
        // TODO: KOMMT HIER DER UPLOAD REIN?
        console.log('Foto bestätigt:', photoUri);

        /*
        const response = await fetch('https://dein-backend.de/api/scan', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: photoUri }),
        });

        const cardData: CardType = await response.json();
        */
       const cardDataTEST: CardType = {
            id: 1,
            name: "Mint",
            number: "001",
            category: "tiere",
            description: "...",
            img: "mint",
        };

        setCardData(cardDataTEST);
        setPhotoUri(null);
        onReturn(true);
    };

    return (
        <View>
            {photoUri ? (
                <CameraRedo
                    photoUri={photoUri}
                    onRetake={retakePicture}
                    onConfirm={confirmPicture}
                    onReturn={onReturn}
                />
            ) : (
                <Camera
                    cameraRef={cameraRef}
                    facing={facing}
                    onReturn={onReturn}
                    onTakePicture={takePicture}
                    onSwitchCamera={() =>
                        setFacing(current =>
                            current === 'back' ? 'front' : 'back'
                        )
                    }
                />
            )}
        </View>
    );
}