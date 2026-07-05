import {useAuth} from "@/app/(auth)/authContext";
import {Card} from "@/components/card";
import {ThemedText} from "@/components/themed-text";
import {CardType} from "@/lib/types/card";
import {Category} from "@/lib/types/categories";
import {LinearGradient} from "expo-linear-gradient";
import {useFocusEffect} from "expo-router";
import {useCallback, useState} from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Modal,
    Pressable,
    RefreshControl,
    StyleSheet,
    View,
} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";

type FeedResponseItem = {
    id: number;
    name: string;
    pictureUrl: string;
    description: string;
    category: Category;
    entryDate: string;
    firstDiscoveredUserId: number;
};

type FriendUser = {
    id: number;
    name: string;
    profile_picture_key?: string;
};

type FeedItem = FeedResponseItem & {
    friendName: string;
    friendProfilePicture?: string;
};

const fallbackProfilePicture = require("@/assets/images/PICA.jpg");

const formatDate = (date: string) => {
    return new Intl.DateTimeFormat("de-DE", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(date));
};

export default function FeedScreen() {
    const {accessToken, loginWithRefreshToken} = useAuth();
    const backendBase = process.env.EXPO_PUBLIC_BACKEND_URL;

    const [feed, setFeed] = useState<FeedItem[]>([]);
    const [selectedCard, setSelectedCard] = useState<CardType | null>(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchUserById = useCallback(async (userId: number): Promise<FriendUser | null> => {
        try {
            const response = await fetch(`${backendBase}/v1/users/${userId}`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                await loginWithRefreshToken();
                return null;
            }

            const data = await response.json();
            return data.user;
        } catch (error) {
            console.error("Error fetching feed user:", error);
            return null;
        }
    }, [accessToken, backendBase, loginWithRefreshToken]);

    const fetchFeed = useCallback(async () => {
        try {
            const response = await fetch(`${backendBase}/v1/friends/feed`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            });

            console.log("Response status:", response);

            if (!response.ok) {
                await loginWithRefreshToken();
                throw new Error(`Feed fetch failed: ${response.status}`);
            }

            const data = await response.json();
            const rawFeed: FeedResponseItem[] = data.feed ?? [];

            const uniqueUserIds = [...new Set(rawFeed.map(item => item.firstDiscoveredUserId))];

            const users = await Promise.all(
                uniqueUserIds.map(async id => {
                    const user = await fetchUserById(id);
                    return [id, user] as const;
                })
            );

            const userMap = new Map<number, FriendUser | null>(users);

            const mappedFeed: FeedItem[] = rawFeed.map(item => {
                const user = userMap.get(item.firstDiscoveredUserId);

                return {
                    ...item,
                    friendName: user?.name ?? "Unbekannter Freund",
                    friendProfilePicture: user?.profile_picture_key,
                    category: item.category.toLowerCase() as Category,
                };
            });

            setFeed(mappedFeed);
        } catch (error) {
            console.error("Error fetching friends feed:", error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [accessToken, backendBase, fetchUserById, loginWithRefreshToken]);

    useFocusEffect(
        useCallback(() => {
            setLoading(true);
            fetchFeed();
        }, [fetchFeed])
    );

    const onRefresh = () => {
        setRefreshing(true);
        fetchFeed();
    };

    const closeCardModal = () => {
        setSelectedCard(null);
    };

    return (
        <LinearGradient
            colors={["#fdd1fb", "#c5faff"]}
            style={{flex: 1}}
        >
            <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
                <View style={styles.header}>
                    <ThemedText style={styles.title}>Friend Feed</ThemedText>
                    <ThemedText style={styles.subtitle}>
                        Neue Entdeckungen deiner Freunde
                    </ThemedText>
                </View>

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#91cacf"/>
                        <ThemedText style={styles.loadingText}>Feed wird geladen ...</ThemedText>
                    </View>
                ) : (
                    <FlatList
                        data={feed}
                        keyExtractor={(item) => `${item.firstDiscoveredUserId}-${item.id}-${item.entryDate}`}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={onRefresh}
                                tintColor="#91cacf"
                            />
                        }
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <ThemedText style={styles.emptyTitle}>
                                    Noch keine Entdeckungen
                                </ThemedText>
                                <ThemedText style={styles.emptyText}>
                                    Wenn deine Freunde neue Karten entdecken, erscheinen sie hier.
                                </ThemedText>
                            </View>
                        }
                        renderItem={({item}) => (
                            <View style={styles.feedEntry}>
                                <View style={styles.userRow}>
                                    <Image
                                        source={
                                            item.friendProfilePicture
                                                ? {uri: item.friendProfilePicture}
                                                : fallbackProfilePicture
                                        }
                                        style={styles.profileImage}
                                    />

                                    <View style={styles.userTextContainer}>
                                        <ThemedText style={styles.friendName}>
                                            {item.friendName}
                                        </ThemedText>
                                        <ThemedText style={styles.feedInfo}>
                                            hat diese Karte entdeckt · {formatDate(item.entryDate)}
                                        </ThemedText>
                                    </View>
                                </View>

                                <View style={styles.cardWrapper}>
                                    <View style={styles.cardShadow}>
                                        <Card
                                            id={item.id}
                                            name={item.name}
                                            number={String(item.id)}
                                            category={item.category}
                                            description={item.description}
                                            img={item.pictureUrl}
                                            size="grid"
                                            onPress={() => {
                                                setSelectedCard({
                                                    id: item.id,
                                                    name: item.name,
                                                    number: String(item.id),
                                                    category: item.category,
                                                    description: item.description,
                                                    img: item.pictureUrl,
                                                });
                                            }}
                                        />
                                    </View>
                                </View>
                            </View>
                        )}
                    />
                )}

                <Modal
                    visible={!!selectedCard}
                    transparent
                    animationType="fade"
                    onRequestClose={closeCardModal}
                >
                    <View style={styles.overlay}>
                        <Pressable
                            style={StyleSheet.absoluteFill}
                            onPress={closeCardModal}
                        />

                        {selectedCard && (
                            <View style={styles.fullCardWrapper}>
                                <Card
                                    {...selectedCard}
                                    size="full"
                                />
                            </View>
                        )}
                    </View>
                </Modal>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    header: {
        paddingTop: 20,
        paddingHorizontal: 20,
        paddingBottom: 12,
    },

    title: {
        fontSize: 30,
        fontWeight: "900",
        color: "#24343d",
    },

    subtitle: {
        marginTop: 4,
        fontSize: 14,
        color: "#5f727c",
    },

    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 24,
        gap: 16,
    },

    feedEntry: {
        backgroundColor: "transparent",
        borderRadius: 28,
        padding: 0,
        elevation: 0,
    },

    userRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 28,
        gap: 12,
        backgroundColor: "rgba(255,255,255,0.92)",
        borderRadius: 24,
        paddingVertical: 12,
        paddingHorizontal: 14,

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.08,
        shadowRadius: 8,

        elevation: 3,
    },

    profileImage: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: "#e7eef1",
        borderWidth: 3,
        borderColor: "#ffffff",
    },

    userTextContainer: {
        flex: 1,
    },

    friendName: {
        fontSize: 17,
        fontWeight: "800",
        color: "#24343d",
    },

    feedInfo: {
        marginTop: 2,
        fontSize: 12,
        color: "#71838c",
    },

    cardWrapper: {
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 20,
        paddingBottom: 42,
        minHeight: 285,
    },

    cardShadow: {
        borderRadius: 18,
        backgroundColor: "#ffffff",
        transform: [{scale: 1.3}],

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 12,
        },
        shadowOpacity: 0.35,
        shadowRadius: 18,

        elevation: 16,
    },

    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
        paddingVertical: 24,
    },

    fullCardWrapper: {
        alignItems: "center",
        width: "100%",
        transform: [{scale: 0.9}],
    },

    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 12,
    },


    loadingText: {
        color: "#5f727c",
        fontSize: 15,
        fontWeight: "700",
    },

    emptyContainer: {
        marginTop: 80,
        padding: 24,
        borderRadius: 24,
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,0.9)",
    },

    emptyTitle: {
        fontSize: 20,
        fontWeight: "900",
        color: "#24343d",
        textAlign: "center",
    },

    emptyText: {
        marginTop: 8,
        fontSize: 14,
        color: "#71838c",
        textAlign: "center",
        lineHeight: 20,
    },
});