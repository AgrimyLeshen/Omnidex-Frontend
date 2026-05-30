import { CardType } from "@/app/types/card";
import { Fonts } from "@/constants/fonts";
import { Image } from "expo-image";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";

export function Card({ name, id, img, description, category, icon, number }: CardType) {
const picMap: Record<string, any> = {
        "@/assets/images/plant.jpg": require("@/assets/images/plant.jpg"),
    };

    return (
        <TouchableOpacity
            style={styles.container}
            activeOpacity={0.9}
        >
            <Image
                style={styles.coverImage}
                source={picMap[img] ?? picMap["@/assets/images/plant.jpg"]}
                contentFit="cover"
            />

            <View style={styles.nameContainer}>
    
                <View style={styles.leftOverlay}>
                    <ThemedText style={styles.textHeading}>{name}</ThemedText>

                    <View style={styles.numberContainer}>
                        <ThemedText style={styles.textNumber}>{number}</ThemedText>
                    </View>
                </View>
            </View>

            <View style={styles.iconContainer}>
                <ThemedText>🍃</ThemedText>
            </View>

            <View style={styles.descriptionContainer}>
                <View style={styles.descriptionBox}>
                    <ThemedText style={styles.textDescription}>
                        {description}
                    </ThemedText>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        position: "relative",
        width: 350,
        height: 536,
        backgroundColor: "#ffffff",
        borderRadius: 25,
        margin: 10,
        borderWidth: 8,
        borderColor: "#ffffff",
        overflow: "hidden",

        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.2,
        shadowRadius: 8,

        elevation: 6,
    },

    coverImage: {
        height: 364,
        width: 332,
        borderBottomRightRadius: 6,
        borderBottomLeftRadius: 6,
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12
    },

    nameContainer: {
        position: "absolute",
        top: 15,
        left: 15,
        right: 15,
    },

    textHeading: {
        fontFamily: Fonts.semiBold,
        fontSize: 32,
        color: "#000000",
        textShadowColor: "#fff",
        textShadowOffset: { width: 0, height: 0},
        textShadowRadius: 6
    },

    numberContainer: {
        marginTop: 8,
        alignSelf: "flex-start",

        backgroundColor: "rgba(255,255,255,0.5)",
        borderRadius: 15,
        paddingHorizontal: 12,
        paddingVertical: 4,
    },

    textNumber: {
        fontSize: 18,
        color: "#000000",
        alignItems: "flex-start"
    },

    leftOverlay: {
        flexDirection: "column",
        backgroundColor: "rgba(255,255,255,0.5)",
        borderRadius: 15,
    },

    iconContainer: {
        position: "absolute",
        width: 55,
        height: 55,
        borderRadius: 30,
        backgroundColor: "rgba(255,255,255,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },

    descriptionContainer: {
        backgroundColor: "#B9D83B",
        padding: 16,
    },

    descriptionBox: {
        backgroundColor: "#D8EAAE",
        borderRadius: 15,
        padding: 16,
        minHeight: 140,
    },

    textDescription: {
        fontSize: 16,
        lineHeight: 24,
    },
});