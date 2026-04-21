import {Text, TouchableOpacity, View} from "react-native";
import {Ionicons} from '@expo/vector-icons';
import {styles} from "./camera-styles";

export function CameraPage() {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.camera}/>
                <View style={styles.controls}>
                    <TouchableOpacity style={styles.cameraIconWrapper}>
                        <Ionicons name="camera-reverse-outline" size={32} color="#333"/>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.mainButton}>
                        <View style={styles.mainButtonInner}/>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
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