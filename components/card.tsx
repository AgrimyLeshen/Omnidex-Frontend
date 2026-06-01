import { CardType } from "@/app/types/card";
import { CATEGORIES } from "@/constants/categories";
import { Fonts } from "@/constants/fonts";
import { Image } from "expo-image";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";

export function Card({ name, id, img, description, category, number }: CardType) {
const picMap: Record<string, any> = {
        "@/assets/images/plant.jpg": require("@/assets/images/plant.jpg"),
    };
    const theme = CATEGORIES[category];
    const Icon = theme.Icon;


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

            <View style={styles.header}>
    
                <View style={styles.nameContainer}>
                    <ThemedText style={styles.textHeading}>{name}</ThemedText>
                </View>
                <View style={styles.numberContainer}>
                    <ThemedText style={styles.textNumber}>{number}</ThemedText>
                </View>
            </View>


            <View style={styles.iconContainer}>
                <View style={[styles.iconBadge, { backgroundColor: theme.colors.primary }]}>
                    <ThemedText>
                        <Icon width={22} height={22} /> 
                    </ThemedText>
                </View>
            </View>

            <View style={[styles.descriptionContainer, { backgroundColor: theme.colors.primary }]}>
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

        backgroundColor: "#FFFFFF",

        borderRadius: 25,
        borderWidth: 10,
        borderColor: "#FFFFFF",

        overflow: "hidden",

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.15,
        shadowRadius: 12,

        elevation: 8,
    },

    coverImage: {
        height: 364,
        width: 332,
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12
    },

    header: {
        position: "absolute",
        top: 5,
        left: 5,
        right: 5,
    },

    textHeading: {
        fontFamily: Fonts.semiBold,
        fontSize: 20,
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
        justifyContent: "center",
        alignItems: "center"
    },

    textNumber: {
        fontFamily: Fonts.semiBold,
        fontSize: 14,
        color: "#000000",
        textAlign: "center",
    },

    nameContainer: {
        width: 242,
        height: 30,
        backgroundColor: "rgba(255,255,255,0.5)",
        borderRadius: 18,
        paddingLeft: 5,
        justifyContent: "center",
    },

    iconContainer: {
        position: "absolute",
        top: 5,
        right: 5,
        width: 46,
        height: 46,
        borderRadius: 30,
        backgroundColor: "rgba(255,255,255,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    iconBadge: {
        position: "absolute",
        width: 40,
        height: 40,
        borderRadius: 30,
        borderWidth: 2,
        borderColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
    },

    descriptionContainer: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    },

    descriptionBox: {
        backgroundColor: "rgba(255,255,255,0.5)",
        borderRadius: 18,
        paddingHorizontal: 20,
        paddingVertical: 18,
    },

    textDescription: {
        fontSize: 13,
        lineHeight: 16,
        color: "#000000",
    },
});