import { ThemedText } from '@/components/themed-text';
import { Ionicons } from '@expo/vector-icons';
import { Image, TouchableOpacity, View } from "react-native";
import { styles } from "./camera-styles";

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
                    <TouchableOpacity style={styles.controlSide} onPress={onReturn}>
                        <Ionicons name="close" size={32} color="#333" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.controlMiddle} onPress={onRetake}>
                        <ThemedText>Wiederholen</ThemedText>
                        <Ionicons name="refresh" size={24} color="#333" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.controlSide} onPress={onConfirm}>
                        <Ionicons name="checkmark" size={32} color="#333" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}