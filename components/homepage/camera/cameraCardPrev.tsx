import { CardType } from "@/app/types/card";
import { ThemedText } from "@/components/themed-text";
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity, View } from 'react-native';
import { Card } from "../../card";
import { styles } from "./cameraCardPrev-styles";

type CameraCardPreviewProps = {
    toCollection: () => void;
    onReturn: () => void;
    cardType: CardType | null;
};

export function CameraCardPrev({toCollection, onReturn, cardType}: CameraCardPreviewProps) {
    if (cardType === null) {
        return;
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.headerPill}>
                <ThemedText>Neuer Eintrag!</ThemedText>
            </TouchableOpacity>
            <Card {...cardType}/>
            <TouchableOpacity style={styles.button} onPress={toCollection}>
                <ThemedText>Zur Collection</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.exitButton} onPress={onReturn}>
                <Ionicons name="close" size={32} color="#333"/>
            </TouchableOpacity>
        </View>
        
    )
}

