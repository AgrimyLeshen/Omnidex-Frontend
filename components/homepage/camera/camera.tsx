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
        <View style={styles.container}>
            <View style={styles.card}>
                <CameraView ref={cameraRef} style={styles.camera} facing={facing}/>
                <View style={styles.controls}>
                    <TouchableOpacity onPress={onReturn}>
                        <Ionicons name="close" size={32} color="#333"/>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.mainButton} onPress={onTakePicture}>
                        <View style={styles.mainButtonInner}/>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={onSwitchCamera}
                    >
                        <Ionicons name="camera-reverse-outline" size={32} color="#333"/>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}