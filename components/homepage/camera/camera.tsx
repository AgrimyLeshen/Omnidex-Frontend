import { Ionicons } from '@expo/vector-icons';
import { CameraType, CameraView } from 'expo-camera';
import { TouchableOpacity, View } from "react-native";
import { styles } from "./camera-styles";

type CameraProps = {
    cameraRef: React.RefObject<CameraView | null>;
    facing: CameraType;
    onReturn: () => void;
    onTakePicture: () => void;
    onSwitchCamera: () => void;
};

export function Camera({ cameraRef, facing, onReturn, onTakePicture, onSwitchCamera }: CameraProps) {

    return (
        <View style={styles.card}>
            <CameraView ref={cameraRef} style={styles.camera} facing={facing}/>
            <View style={styles.bottomBar}>
                <TouchableOpacity style={styles.sideButton} onPress={onReturn}>
                    <Ionicons name="close" size={32} color="#333" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.shutterButton} onPress={onTakePicture}>
                    <View style={styles.shutterInner} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.sideButton} onPress={onSwitchCamera}>
                    <Ionicons name="camera-reverse-outline" size={32} color="#333" />
                </TouchableOpacity>
            </View>
        </View>
    );
}