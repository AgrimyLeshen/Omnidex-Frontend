import { Fonts } from "@/constants/fonts";
import { Image } from "expo-image";
import {StyleSheet, TouchableOpacity, View} from "react-native";
import { ThemedText } from "../themed-text";
import {Friend} from "@/lib/types/friend";
import { Ionicons } from "@expo/vector-icons";

type Props = Friend & {
    onAccept?: (friend_id: number) => void;
    onReject?: (friend_id: number) => void;
    onDelete?: (friend_id: number) => void;
};

export default function FriendEntry({
                                        profilePic,
                                        name,
                                        id,
                                        status,
                                        onAccept,
                                        onReject,
                                        onDelete,
                                    }: Props) {
    return (
        <View style={styles.wrapper}>
            <Image style={styles.profileImg} source={profilePic} />

            <View style={styles.textContainer}>
                <ThemedText
                    style={styles.nameStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                >
                    {name}
                </ThemedText>
                <ThemedText style={styles.idStyle}>#{id}</ThemedText>
            </View>

            <View style={styles.actions}>
                {status === "accepted" && (
                    <TouchableOpacity onPress={() => onDelete?.(id)}>
                        <Ionicons name="trash-outline" size={22} color="red" />
                    </TouchableOpacity>
                )}

                {status === "pending" && (
                    <View style={styles.pendingActions}>
                        <TouchableOpacity onPress={() => onAccept?.(id)}>
                            <Ionicons name="checkmark-circle-outline" size={26} color="green" />
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => onReject?.(id)}>
                            <Ionicons name="close-circle-outline" size={26} color="#999" />
                        </TouchableOpacity>
                    </View>
                )}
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
        flex: 1,
        minWidth: 0,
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
        fontSize: 18,
        flexShrink: 1,
    },
    idStyle: {
        fontSize: 10,
        color: "#888888",
    },
    actions: {
        marginLeft: "auto",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    pendingActions: {
        flexDirection: "row",
        gap: 8,
    },
    delete: {
        color: "red",
        fontWeight: "600",
    },
    accept: {
        color: "green",
        fontWeight: "600",
    },
    reject: {
        color: "#999",
        fontWeight: "600",
    },
});