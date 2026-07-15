import { Ionicons } from '@expo/vector-icons';
import { CameraType, CameraView } from 'expo-camera';
import { StyleSheet, TouchableOpacity, View } from "react-native";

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
            <CameraView testID="camera-view" ref={cameraRef} style={styles.camera} facing={facing}/>
            <View style={styles.bottomBar}>
                <TouchableOpacity testID="return-button" style={styles.sideButton} onPress={onReturn}>
                    <Ionicons name="close" size={32} color="#333" />
                </TouchableOpacity>

                <TouchableOpacity testID="take-picture-button" style={styles.shutterButton} onPress={onTakePicture}>
                    <View style={styles.shutterInner} />
                </TouchableOpacity>

                <TouchableOpacity testID="switch-camera-button" style={styles.sideButton} onPress={onSwitchCamera}>
                    <Ionicons name="camera-reverse-outline" size={32} color="#333" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        width: '95%',
        height: '95%',
        backgroundColor: 'white',
        borderRadius: 25,
        overflow: 'hidden',
        flexDirection: 'column',
    },
    camera: {
        flex: 1,
        backgroundColor: '#D3D3D3',
        margin: 20,
        marginBottom: 0,
        borderRadius: 16,
    },
    bottomBar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-evenly",
        paddingVertical: 18,
        paddingHorizontal: 20,
    },
    sideButton: {
        justifyContent: "center",
        alignItems: "center",
        padding: 10,
    },
    shutterButton: {
        width: 76,
        height: 76,
        borderRadius: 38,
        backgroundColor: "#D9D9D9",
        justifyContent: "center",
        alignItems: "center",
    },
    shutterInner: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: "#909090",
    },
});