import { Profil } from "@/app/types/profile";
import { Fonts } from "@/constants/fonts";
import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "../themed-text";

export default function FriendEntry({ profilePic, name, id }: Profil) {
    const picMap: Record<string, any> = {
        "@/assets/images/FriendPic.gif":  require('@/assets/images/FriendPic.gif'),
    };
    return (
        <View style={styles.wrapper}>
            <Image
                style={styles.profileImg}
                source={picMap[profilePic] ?? picMap["@/assets/images/FriendPic.gif"]}
            />
            <View style={styles.textContainer}>
                <ThemedText style={styles.nameStyle}>{name}</ThemedText>
                <ThemedText style={styles.idStyle}>#{id}</ThemedText>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        marginHorizontal: 15,
        flexDirection: "row",
        gap: 15,
        backgroundColor: "#ffffff",
        padding: 5,
        borderRadius: 10,
        alignItems: "center",
    },
    textContainer: {
        flexDirection: "column",
        gap: 2,
    },
    profileImg: {
        width: 70,
        height: 70,
        borderWidth: 2,
        borderRadius: 70 / 2,
        objectFit: "cover",
        borderColor: '#9292920'
    },
    nameStyle: {
        fontFamily: Fonts.semiBold,
        fontSize: 20,
    },
    idStyle: {
        fontSize: 10,
        color: "#888888",
    },
});