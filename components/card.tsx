import { CardType } from "../lib/types/card";
import { Category } from "../lib/types/categories";
import { CATEGORIES } from "@/constants/categories";
import { Fonts } from "@/constants/fonts";
import { Image } from "expo-image";
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";

export function Card({ name, id, img, description, category, number, size = "full", onPress, isEditMode = false, onCategoryChange }: CardType) {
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
                testID="card-pressable"
                style={styles.container}
                activeOpacity={0.9}
                onPress={onPress}
            >
                <Image
                    style={styles.coverImage}
                    source={img ? {uri: img} : require("@/assets/images/plant.jpg")}
                    alt="card-front"
                    contentFit="cover"
                />

                <View style={styles.header}>
        
                    <View style={styles.nameContainer}>
                        <ThemedText numberOfLines={1} adjustsFontSizeToFit style={styles.textHeading}>{name}</ThemedText>
                    </View>
                    <View style={styles.numberContainer}>
                        <ThemedText style={styles.textNumber}>{number}</ThemedText>
                    </View>
                </View>


                <View style={styles.iconContainer}>
                    <View style={[styles.iconBadge, { backgroundColor: theme.colors.primary }]}>
                        <ThemedText>
                            <Icon width={22} height={22}/> 
                        </ThemedText>
                    </View>
                </View>

                {isEditMode && (
                    <View style={styles.categorySelector}>
                        {Object.keys(CATEGORIES).filter((cat) => cat !== "standard").map((cat) => (
                            <TouchableOpacity
                                key={cat}
                                style={styles.categoryButton}
                                onPress={() =>onCategoryChange?.(cat as Category)}
                            >
                                <ThemedText>
                                    {CATEGORIES[cat as Category].name}
                                </ThemedText>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
                <LinearGradient
                    colors={[theme.colors.secondary, theme.colors.primary]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.descriptionContainer}
                >
                    <View style={styles.descriptionBox}>
                        <ThemedText style={styles.textDescription}>
                            {description}
                        </ThemedText>
                    </View>
                </LinearGradient>
            </TouchableOpacity>
    );
}


const createStyles = (scale: number) => {
  const s = (v: number) => v * scale;
    return StyleSheet.create({
        container: {
            position: "relative",
            width: s(350),
            height: "auto",

            backgroundColor: "#FFFFFF",

            borderRadius: s(25),
            borderWidth: s(10),
            borderColor: "#FFFFFF",

            overflow: "visible",

            shadowColor: "#000",
            shadowOffset: {
                width: s(0),
                height: s(8),
            },
            shadowOpacity: 0.15,
            shadowRadius: s(12),

            elevation: 0,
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
            zIndex: 1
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
            minHeight: s(30),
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
            zIndex: 1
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
            zIndex: 1,
            elevation: 1,
            borderBottomLeftRadius: s(12),
            borderBottomRightRadius: s(12)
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
        categorySelector: {
            position: "absolute",
            top: s(60),
            right: s(5),
            backgroundColor: "#fff",
            borderRadius: s(12),
            padding: s(8),
            gap: s(4),

            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.15,
            shadowRadius: 4,
            elevation: 1000,
            zIndex: 1000
        },

        categoryButton: {
            paddingVertical: s(6),
            paddingHorizontal: s(10),
            borderRadius: s(8),
        },
    });
}