import {Fonts} from "@/constants/fonts";
import {Image} from "expo-image";
import {ArrowRight, X} from 'lucide-react-native';
import {useCallback, useState} from "react";
import {
    Modal,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {ThemedText} from "../themed-text";
import FriendEntry from "./friend-entry";
import {useAuth} from "@/app/(auth)/authContext";
import {useFocusEffect} from "expo-router";

type Friend = {
    id: number;
    name: string;
    profilePic: string;
    status: string;
}

export default function FriendTab() {
    const [modalVisible, setModalVisible] = useState(false);
    const {userId, accessToken, loginWithRefreshToken} = useAuth();
    const backendBase = process.env.EXPO_PUBLIC_BACKEND_URL;
    const [friendCode, setFriendCode] = useState<string>("");
    const [friends, setFriends] = useState<Friend[]>([]);

    useFocusEffect(
        useCallback(() => {
            const fetchFriendCode = async () => {
                try {
                    const response = await fetch(`${backendBase}/v1/users/${userId}`, {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                            "Content-Type": "application/json",
                        },
                    });

                    if (!response.ok) {
                        throw new Error("Failed to fetch user profile");
                        loginWithRefreshToken();
                    }

                    const data = await response.json();
                    setFriendCode(data.user.friend_code);
                    console.log("User profile:", data.user);
                } catch (error) {
                    console.error("Error fetching user profile:", error);
                }
            }

            const fetchFriendList = async () => {
                try {
                    const response = await fetch(`${backendBase}/v1/friends`, {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                            "Content-Type": "application/json",
                        },
                    });

                    if (!response.ok) {
                        throw new Error("Failed to fetch friends");
                        loginWithRefreshToken();
                    }

                    const data = await response.json();
                    const friends = data.friends.map(async (res: { friend_id: number, status: string }) => {
                        try {
                            const response = await fetch(`${backendBase}/v1/users/${res.friend_id}`, {
                                method: "GET",
                                headers: {
                                    Authorization: `Bearer ${accessToken}`,
                                    "Content-Type": "application/json",
                                },
                            });

                            if (!response.ok) {
                                throw new Error("Failed to fetch user profile");
                                loginWithRefreshToken();
                            }

                            const data = await response.json();
                            return {
                                id: res.friend_id,
                                name: data.user.name,
                                profilePic: data.user.profile_picture_key,
                                status: res.status,
                            }
                        } catch (error) {
                            console.error("Error fetching user profile:", error);
                        }
                    })
                    setFriends(await Promise.all(friends));
                    console.log("Friends:", data.friends);
                } catch (error) {
                    console.error("Error fetching friends:", error);
                }
            }

            fetchFriendCode();
            fetchFriendList();
        }, [])
    )

    return (
        <View style={styles.wrapper}>
            <View style={styles.previewSection}>
                <ThemedText style={styles.sectionTitle}>Freunde</ThemedText>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.previewRow}
                    contentContainerStyle={{flexGrow: 1, justifyContent: 'center'}}

                >
                    <View style={styles.rowContent}>
                        <View style={styles.avatarRow}>
                            {friends.slice(0, 4).map((friend: Friend) => (
                                <View key={friend.id} style={styles.friendItem}>
                                    <Image
                                        source={friend.profilePic}
                                        style={styles.avatar}
                                    />
                                    <ThemedText style={styles.friendName} numberOfLines={1}
                                                ellipsizeMode="tail">{friend.name}</ThemedText>
                                </View>
                            ))}
                        </View>

                        <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.seeAllRow}
                                          testID="close-button">
                            <ThemedText style={styles.seeAllText}>Mehr</ThemedText>
                            <ArrowRight size={16} color="#888"/>
                        </TouchableOpacity>

                    </View>
                </ScrollView>
            </View>

            <Modal
                animationType="slide"
                transparent
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.overlay}>
                    <SafeAreaView style={styles.modalContainer}>
                        <View style={styles.header}>
                            <ThemedText style={styles.title}>Freunde</ThemedText>
                            <ThemedText style={styles.friendCode}>Friend Code: {friendCode}</ThemedText>

                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <ThemedText style={styles.closeButton}><X></X></ThemedText>
                            </TouchableOpacity>
                        </View>

                        <ScrollView>
                            {friends.map((friend: Friend) => (
                                <FriendEntry
                                    key={friend.id}
                                    {...friend}
                                />
                            ))}
                        </ScrollView>
                    </SafeAreaView>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 'auto',
    },
    previewSection: {
        width: "100%",
        padding: 5,
        borderRadius: 16,
        backgroundColor: "#fff",
        display: 'flex',
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 3},
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 3,
        alignItems: 'center',
        justifyContent: 'center'
    },

    sectionTitle: {
        fontSize: 18,
        fontFamily: Fonts.semiBold,
        color: "#111",
        marginBottom: 10,
    },

    previewRow: {
        width: "100%",
    },


    friendItem: {
        alignItems: "center",
        marginRight: 2,
    },

    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "flex-end",
    },

    modalContainer: {
        backgroundColor: "#fff",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        minHeight: 300,
        maxHeight: "50%",
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },

    title: {
        fontFamily: Fonts.semiBold
    },

    closeButton: {
        fontSize: 20,
        color: "#666",
        padding: 4,
    },
    rowContent: {
        flexDirection: "column",
        width: '100%'
    },

    avatarRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 12,
    },


    avatar: {
        width: 48,
        height: 48,
        borderRadius: 40,
        borderWidth: 2,
        backgroundColor: "#E5E7EB",
    },

    friendName: {
        fontSize: 11,
        color: "#111",
        width: 52,
        textAlign: "center",
    },

    seeAllText: {
        color: '#000',
        fontSize: 18,
        fontFamily: Fonts.semiBold
    },

    seeAllRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
    friendCode: {
        fontSize: 12,
        color: "#888",
    }


});