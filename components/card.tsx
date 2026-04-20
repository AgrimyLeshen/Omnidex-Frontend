import { type CardType } from '@/app/types/card'
import { Image, StyleSheet, Text, View } from 'react-native'

export function Card({ nameHeading, number, img, description }: CardType) {
    return (
        <View style={styles.container}>
            <Image source={{ uri: img }} style={styles.coverImage} />
            <View style={styles.overlay}>
                <Text style={styles.textHeading}>{nameHeading}</Text>
                <Text style={styles.textNumber}>No. {number}</Text>
            </View>
            <Text style={styles.textDescription}>{description}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        position: "relative",
        backgroundColor: "#ffffff",
        borderRadius: 10,
        margin: 10,
        borderWidth: 7,
        borderColor: "#808080"
    },

    coverImage: {
        height: 330,
        width: "100%",
    },

    overlay: {
        position: "absolute",
        top: 10,
        left: 10,
    },

    textHeading: {
        fontWeight: "800",
        fontSize: 20,
        color: "#000000",
        backgroundColor: "#ffffff",
        padding: 5,
        borderRadius: 3,
        borderWidth: 1,
        borderColor: "#000000",
        textAlign: "center",
                
    },

    textNumber: {
        fontSize: 10,
        fontStyle: "italic",
        marginTop: 6,
        width:60,
        color: "#000000",
        backgroundColor: "# ",
        padding: 5,
        borderWidth: 1,
        borderRadius: 3
    },

    textDescription: {
        marginTop: 10,
        borderWidth: 2,
        borderRadius: 8,
        padding: 10,
        margin: 10,
        fontSize: 12,
    },
})