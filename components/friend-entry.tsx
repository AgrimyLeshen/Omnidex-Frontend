import { Profil } from "@/app/types/profile";
import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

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
                <Text style={styles.nameStyle}>{name}</Text>
                <Text style={styles.idStyle}>#{id}</Text>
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
        objectFit: "cover"
    },
    nameStyle: {
        fontWeight: "bold",
        fontSize: 20,
    },
    idStyle: {
        fontSize: 10,
        color: "#888888",
    },
});