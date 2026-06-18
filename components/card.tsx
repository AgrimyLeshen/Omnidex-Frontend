import { CardType } from "@/app/types/card";
import { CATEGORIES } from "@/constants/categories";
import { Fonts } from "@/constants/fonts";
import { Image } from "expo-image";
import { useMemo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";

export function Card({ name, id, img, description, category, number, size = "full", onPress }: CardType) {
const picMap: Record<string, any> = {
        "@/assets/images/plant.jpg": require("@/assets/images/plant.jpg"),
    };
    const theme = CATEGORIES[category];
    const Icon = theme.Icon;

    const scale = size === "grid" ? 145 / 350 : 1;
    const styles = useMemo(
        () => createStyles(scale),
        [scale]
    );

    return (
            <TouchableOpacity
                style={styles.container}
                activeOpacity={0.9}
                onPress={onPress}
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


const createStyles = (scale: number) => {
  const s = (v: number) => v * scale;
    return StyleSheet.create({
        container: {
            position: "relative",
            width: s(350),
            height: s(536),

            backgroundColor: "#FFFFFF",

            borderRadius: s(25),
            borderWidth: s(10),
            borderColor: "#FFFFFF",

            overflow: "hidden",

            shadowColor: "#000",
            shadowOffset: {
                width: s(0),
                height: s(8),
            },
            shadowOpacity: 0.15,
            shadowRadius: s(12),

            elevation: 8,
        },

        coverImage: {
            height: s(364),
            width: s(332),
            borderTopLeftRadius: s(12),
            borderTopRightRadius: s(12)
        },

        header: {
            position: "absolute",
            top: s(5),
            left: s(5),
            right: s(5),
        },

        textHeading: {
            fontFamily: Fonts.semiBold,
            fontSize: s(20),
            color: "#000000",
            textShadowColor: "#fff",
            textShadowOffset: { width: 0, height: 0},
            textShadowRadius: s(6)
        },

        numberContainer: {
            marginTop: s(8),
            alignSelf: "flex-start",

            backgroundColor: "rgba(255,255,255,0.5)",
            borderRadius: s(15),
            paddingHorizontal: s(12),
            paddingVertical: s(4),
            justifyContent: "center",
            alignItems: "center"
        },

        textNumber: {
            fontFamily: Fonts.semiBold,
            fontSize: s(14),
            color: "#000000",
            textAlign: "center",
        },

        nameContainer: {
            width: s(242),
            height: s(30),
            backgroundColor: "rgba(255,255,255,0.5)",
            borderRadius: s(18),
            paddingLeft: s(5),
            justifyContent: "center",
        },

        iconContainer: {
            position: "absolute",
            top: s(5),
            right: s(5),
            width: s(46),
            height: s(46),
            borderRadius: s(30),
            backgroundColor: "rgba(255,255,255,0.5)",
            justifyContent: "center",
            alignItems: "center",
        },
        iconBadge: {
            position: "absolute",
            width: s(40),
            height: s(40),
            borderRadius: s(30),
            borderWidth: s(2),
            borderColor: "#FFFFFF",
            justifyContent: "center",
            alignItems: "center",
        },

        descriptionContainer: {
        paddingHorizontal: s(20),
        paddingVertical: s(18),
        },

        descriptionBox: {
            backgroundColor: "rgba(255,255,255,0.5)",
            borderRadius: s(18),
            paddingHorizontal: s(20),
            paddingVertical: s(18),
        },

        textDescription: {
            fontSize: s(13),
            lineHeight: s(16),
            color: "#000000",
        },
    });
}