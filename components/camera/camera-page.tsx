import { Ionicons } from '@expo/vector-icons';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "./camera-styles";

export function CameraPage() {

    const [permission, requestPermission] = useCameraPermissions();

    const [facing, setFacing] = useState<CameraType>('back');

    const cameraRef = useRef<CameraView>(null);
    
    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Button
                    title="Kamera erlauben"
                    onPress={requestPermission}
                />
            </View>
        );
    }

    const takePicture = async () => {
        if (!cameraRef.current) return;

        const photo = await cameraRef.current.takePictureAsync();

        console.log(photo);
    };


    <View style={styles.container}>
        <View style={styles.card}>
            <View style={styles.camera}/>
            <CameraView ref={cameraRef} style={styles.camera} facing={facing}/>
                <TouchableOpacity style={styles.cameraIconWrapper}>
                    <Ionicons name="camera-reverse-outline" size={32} color="#333"/>
                </TouchableOpacity>
                <TouchableOpacity style={styles.mainButton} onPress={takePicture}>
                    <View style={styles.mainButtonInner}/>
                </TouchableOpacity>
            </View>
        </View>
    </View>
}

export function CameraPageRedo() {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.image}/>
                <View style={styles.redoControls}>
                    <TouchableOpacity>
                        <Ionicons name="close" size={32} color="#333"/>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.repeatButton}>
                        <Text>Wiederholen</Text>
                        <Ionicons name="refresh" size={32} color="#333"/>
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Ionicons name="checkmark" size={32} color="#333" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}