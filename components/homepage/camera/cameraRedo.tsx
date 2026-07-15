import { ThemedText } from '@/components/themed-text';
import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

type CameraRedoProps = {
    photoUri: string;
    onRetake: () => void;
    onConfirm: () => void;
    onReturn: () => void;
};


export function CameraRedo({ photoUri, onRetake, onConfirm, onReturn }: CameraRedoProps) {

    return (
        <View style={styles.cameraContainer}>
            <View style={styles.card}>
                <Image source={{ uri: photoUri }} style={styles.image} />
                <View style={styles.controls}>
                    <TouchableOpacity testID="return-button" style={styles.controlSide} onPress={onReturn}>
                        <Ionicons name="close" size={32} color="#333" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity testID="retake-button" style={styles.controlMiddle} onPress={onRetake}>
                        <ThemedText>Wiederholen</ThemedText>
                        <Ionicons name="refresh" size={24} color="#333" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity testID="confirm-button" style={styles.controlSide} onPress={onConfirm}>
                        <Ionicons name="checkmark" size={32} color="#333" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
        cameraContainer: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
        },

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
        image: {
            flex: 1,
            backgroundColor: '#D3D3D3',
            margin: 20,
            marginBottom: 0,
            borderRadius: 16,
        },
        controls: {
            width: "90%",
            alignSelf: "center",
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#BDBDBD",
            borderRadius: 20,
            overflow: "hidden",
            margin: 20,
        },

        controlSide: {
            width: 60,
            justifyContent: "center",
            alignItems: "center",
            paddingVertical: 14,
        },

        controlMiddle: {
            flex: 1,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 8,
            paddingVertical: 14,
        },

        divider: {
            width: 1,
            alignSelf: "stretch",
            backgroundColor: "#BDBDBD",
        },
    }
)