import { CardType } from '@/app/types/card';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedText } from "../../themed-text";
import { Camera } from './camera';
import { styles } from "./cameraComp-styles";
import { CameraRedo } from "./cameraRedo";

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

    const confirmPicture = () => {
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
            description: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.",
            img: "mint",
        };

        setCardData(cardDataTEST);
        setPhotoUri(null);
        onReturn(true);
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
                            current === 'back' ? 'front' : 'back'
                        )
                    }
                />
            )}
        </View>
    );
}