import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { Camera } from "./camera";
import { styles } from "./camera-styles";
import { CameraRedo } from "./cameraRedo";
import ScrollView = Animated.ScrollView;

export function CameraComp() {

    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setFacing] = useState<CameraType>('back');
    const [photoUri, setPhotoUri] = useState<string | null>(null);

    const cameraRef = useRef<CameraView | null>(null);

    if (!permission) {
        return <View />;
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
        // TODO: Hier später z.B. Upload/Navigation einbauen
        console.log('Foto bestätigt:', photoUri);
        setPhotoUri(null);
    };

    return (
        <ScrollView>
            {photoUri ? (
                <CameraRedo
                    photoUri={photoUri}
                    onRetake={retakePicture}
                    onConfirm={confirmPicture}
                />
            ) : (
                <Camera
                    cameraRef={cameraRef}
                    facing={facing}
                    onTakePicture={takePicture}
                    onSwitchCamera={() =>
                        setFacing(current =>
                            current === 'back' ? 'front' : 'back'
                        )
                    }
                />
            )}
        </ScrollView>
    );
}