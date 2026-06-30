import { Ionicons } from '@expo/vector-icons';
import { CameraType, CameraView } from 'expo-camera';
import { TouchableOpacity, View } from "react-native";
import { styles } from "./camera-styles";

type CameraProps = {
    cameraRef: React.RefObject<CameraView | null>;
    facing: CameraType;
    onTakePicture: () => void;
    onSwitchCamera: () => void;
};

export function Camera({ cameraRef, facing, onTakePicture, onSwitchCamera }: CameraProps) {

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <CameraView ref={cameraRef} style={styles.camera} facing={facing}/>
                <View style={styles.controls}>
                    <TouchableOpacity
                        style={styles.cameraIconWrapper}
                        onPress={onSwitchCamera}
                    >
                        <Ionicons name="camera-reverse-outline" size={32} color="#333"/>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.mainButton} onPress={onTakePicture}>
                        <View style={styles.mainButtonInner}/>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}