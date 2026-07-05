import {Fonts} from "@/constants/fonts";
import {Image} from "expo-image";
import {ArrowRight, X} from 'lucide-react-native';
import {useCallback, useState} from "react";
import {
    Modal,
    ScrollView,
    StyleSheet, TextInput,
    TouchableOpacity,
    View
} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {ThemedText} from "../themed-text";
import FriendEntry from "./friend-entry";
import {useAuth} from "@/app/(auth)/authContext";
import {useFocusEffect} from "expo-router";
import {Friend} from "@/lib/types/friend";
import {Ionicons} from "@expo/vector-icons";

export default function FriendTab() {
    const [modalVisible, setModalVisible] = useState(false);
    const {userId, accessToken, loginWithRefreshToken} = useAuth();
    const backendBase = process.env.EXPO_PUBLIC_BACKEND_URL;
    const [friendCode, setFriendCode] = useState<string>("");
    const [friends, setFriends] = useState<Friend[]>([]);
    const [requestModalVisible, setRequestModalVisible] = useState(false);
    const [friendCodeInput, setFriendCodeInput] = useState("");

    const loadFriends = useCallback(async () => {
        try {
            const response = await fetch(`${backendBase}/v1/friends`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                await loginWithRefreshToken();
                throw new Error(`${response.status} ${response.statusText}`);
            }

            const response2 = await fetch(`${backendBase}/v1/friends/requests`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            });

            if (!response2.ok) {
                await loginWithRefreshToken();
                throw new Error(`${response2.status} ${response2.statusText}`);
            }

            const data = await response.json();
            const data2 = await response2.json();

            const merged = [
                ...data.friends.map((res: { friendId: number; status: string }) => ({
                    friend_id: res.friendId,
                    status: res.status,
                })),
                ...data2.requests.map((res: { sender_id: number; status: string }) => ({
                    friend_id: res.sender_id,
                    status: res.status,
                })),
            ];

            console.log("Merged data:", merged);

            const friends = merged.map(async (res) => {
                try {
                    const response = await fetch(`${backendBase}/v1/users/${res.friend_id}`, {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                            "Content-Type": "application/json",
                        },
                    });

                    if (!response.ok) {
                        await loginWithRefreshToken();
                        throw new Error(`Failed to fetch user profile, status: ${response.status} ${response.statusText}`);
                    }

                    const data = await response.json();

                    return {
                        id: res.friend_id,
                        name: data.user.name,
                        profilePic: data.user.profile_picture_key,
                        status: res.status,
                    };
                } catch (error) {
                    console.error(error);
                    return null;
                }
            });

            const resolved = (await Promise.all(friends))
                .filter((f): f is Friend => f !== null);

            setFriends(resolved);
        } catch (error) {
            console.error("Error fetching friends:", error);
        }
    }, [accessToken, backendBase, loginWithRefreshToken]);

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

            fetchFriendCode();
            loadFriends();
        }, [loadFriends])
    );

    const handleAcceptFriend = async (friendId: number) => {
        try {
            const response = await fetch(`${backendBase}/v1/friends/requests/${friendId}`, {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({status: "ACCEPTED"})
            });

            if (!response.ok) {
                await loginWithRefreshToken();
                throw new Error(`${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            console.log("Friend request accepted:", data);
            setFriends((prevFriends) =>
                prevFriends.map((friend) =>
                    friend.id === friendId ? {...friend, status: "accepted"} : friend
                )
            )
        } catch (error) {
            console.error("Error accepting friend request:", error);
        }
    }

    const handleDeclineFriend = async (friendId: number) => {
        try {
            const response = await fetch(`${backendBase}/v1/friends/requests/${friendId}`, {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({status: "DECLINED"})
            });
            if (!response.ok) {
                await loginWithRefreshToken();
                throw new Error("Failed to decline friend request");
            }
            const data = await response.json();
            console.log("Friend request declined:", data);
            setFriends((prevFriends) =>
                prevFriends.filter((friend) => friend.id !== friendId)
            );
        } catch (error) {
            console.error("Error declining friend request:", error);
        }
    }

    const handleDeleteFriend = async (friendId: number) => {
        try {
            const response = await fetch(`${backendBase}/v1/friends/${friendId}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                }
            });
            if (!response.ok) {
                await loginWithRefreshToken();
                throw new Error("Failed to delete friend");
            }
            const data = await response.json();
            console.log("Friend deleted:", data);
            setFriends((prevFriends) =>
                prevFriends.filter((friend) => friend.id !== friendId)
            );
        } catch (error) {
            console.error("Error deleting friend:", error);
        }
    }

    const sendFriendRequest = async () => {
        try {
            const response = await fetch(`${backendBase}/v1/friends/requests/${friendCodeInput}`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                }
            });

            if (!response.ok) {
                await loginWithRefreshToken();
                throw new Error("Failed to send friend request");
            }

            setFriendCodeInput("");
            setRequestModalVisible(false);
            loadFriends();
        } catch (e) {
            console.error(e);
        }
    };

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

                        <TouchableOpacity
                            onPress={() => setRequestModalVisible(true)}
                            style={styles.addFriendButton}
                        >
                            <ThemedText style={styles.addFriendText}>+ Add Friend</ThemedText>
                        </TouchableOpacity>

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
                            <View style={styles.headerLeft}>
                                <ThemedText style={styles.title}>Freunde</ThemedText>
                                <ThemedText style={styles.friendCode}>
                                    Friend Code: {friendCode}
                                </ThemedText>
                            </View>

                            <View style={styles.headerActions}>
                                <TouchableOpacity onPress={loadFriends}>
                                    <Ionicons name="refresh" size={22} color="#333" />
                                </TouchableOpacity>

                                <TouchableOpacity onPress={() => setModalVisible(false)}>
                                    <Ionicons name="close" size={22} color="#333" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <ScrollView>
                            {friends.map((friend: Friend) => (
                                <FriendEntry
                                    key={friend.id}
                                    onAccept={handleAcceptFriend}
                                    onDelete={handleDeleteFriend}
                                    onReject={handleDeclineFriend}
                                    {...friend}
                                />
                            ))}
                        </ScrollView>
                    </SafeAreaView>
                </View>
            </Modal>
            <Modal
                transparent
                animationType="fade"
                visible={requestModalVisible}
                onRequestClose={() => setRequestModalVisible(false)}
            >
                <View style={styles.promptOverlay}>
                    <View style={styles.promptBox}>
                        <ThemedText style={styles.promptTitle}>
                            Friend Request senden
                        </ThemedText>

                        <TextInput
                            value={friendCodeInput}
                            onChangeText={setFriendCodeInput}
                            placeholder="Friend Code eingeben"
                            style={styles.input}
                        />

                        <View style={styles.promptActions}>
                            <TouchableOpacity
                                onPress={() => setRequestModalVisible(false)}
                            >
                                <ThemedText>Cancel</ThemedText>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={sendFriendRequest}
                            >
                                <ThemedText style={{ color: "green" }}>
                                    Send
                                </ThemedText>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
        ;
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
        paddingRight: 80
    },
    headerActions: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        position: "absolute",
        right: 10,
        top: 10,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 16,
    },

    headerLeft: {
        flex: 1,
        paddingRight: 10,
    },
    promptOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },

    promptBox: {
        width: "80%",
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 12,
        gap: 12,
    },

    promptTitle: {
        fontSize: 16,
        fontFamily: Fonts.semiBold,
    },

    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 10,
    },

    promptActions: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    addFriendButton: {
        marginTop: 10,
        padding: 8,
        backgroundColor: "#eee",
        borderRadius: 8,
        alignItems: "center",
    },

    addFriendText: {
        fontWeight: "600",
    },

});