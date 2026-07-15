import { ThemedText } from "@/components/themed-text";
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { CardType } from "../../../lib/types/card";
import { Card } from "../../card";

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
            <Card {...cardType} />

            <View style={styles.buttonRow}>
                <TouchableOpacity testID="to-collection-button" style={styles.button} onPress={toCollection}>
                    <ThemedText>Zur Collection</ThemedText>
                </TouchableOpacity>

                <TouchableOpacity testID="return-button" style={styles.exitButton} onPress={onReturn}>
                    <Ionicons name="close" size={32} color="#333" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "gray",
        gap: 10,
        padding: 10,
    },

    buttonRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },

    button: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 25,
    },

    exitButton: {
        padding: 5,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 25,
    },
});