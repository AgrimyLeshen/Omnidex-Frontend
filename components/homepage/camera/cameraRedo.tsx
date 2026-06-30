import { Ionicons } from '@expo/vector-icons';
import { Image, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./camera-styles";

type CameraRedoProps = {
    photoUri: string;
    onRetake: () => void;
    onConfirm: () => void;
};


export function CameraRedo({ photoUri, onRetake, onConfirm }: CameraRedoProps) {

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Image source={{ uri: photoUri }} style={styles.image} />
                <View style={styles.redoControls}>
                    <TouchableOpacity onPress={onRetake}>
                        <Ionicons name="close" size={32} color="#333"/>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.repeatButton} onPress={onRetake}>
                        <Text>Wiederholen</Text>
                        <Ionicons name="refresh" size={32} color="#333"/>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onConfirm}>
                        <Ionicons name="checkmark" size={32} color="#333" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}