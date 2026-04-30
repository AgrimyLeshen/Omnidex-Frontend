import { Profil } from "@/app/types/profile";
import { useState } from "react";
import {
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FriendEntry from "./friend-entry";

export default function FriendTab() {
    const [modalVisible, setModalVisible] = useState(false);
    const customData: Profil[] = require('@/assets/images/dummyDataFriends.json');

    const images: Record<string, any> = {
        FriendPic: require('@/assets/images/FriendPic.gif'),
    };

    return (
        <View style={styles.wrapper}>

            <View style={styles.previewSection}>
                <Text style={styles.sectionTitle}>Freunde</Text>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.previewRow}
                >
                    <View style={styles.rowContent}>
                        <View style={styles.avatarRow}>
                            {customData.slice(0, 4).map((friend: Profil) => (
                                <Image
                                    key={friend.id}
                                    source={images[friend.profilePic] ?? images.FriendPic}
                                    style={styles.avatar}
                                />
                            ))}
                            <TouchableOpacity
                                style={styles.seeAllButton}
                                onPress={() => setModalVisible(true)}
                            >
                                <Text style={styles.seeAllText}>Alle{'\n'}anzeigen</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.nameRow}>
                            {customData.slice(0, 4).map((friend: Profil) => (
                                <Text key={friend.id} style={styles.friendName} numberOfLines={1}>
                                    {friend.name}
                                </Text>
                            ))}

                            <View style={styles.namePlaceholder} />
                        </View>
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
                            <Text style={styles.title}>Freunde</Text>

                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Text style={styles.closeButton}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView>
                            {customData.map((friend: Profil) => (
                                <FriendEntry
                                    key={friend.id}
                                    name={friend.name}
                                    id={friend.id}
                                    profilePic={friend.profilePic}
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
        flex: 1,
    },

    previewSection: {
        height: 130,
        width: "100%",
        padding: 10,
        borderRadius: 10,
        backgroundColor: "#fff",
        alignItems: "flex-start",
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111",
        marginBottom: 10,
    },

    previewRow: {
        width: "100%",
    },

    friendItem: {
        alignItems: "center",
        marginRight: 12,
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
        fontSize: 20,
        fontWeight: "700",
    },

    closeButton: {
        fontSize: 20,
        color: "#666",
        padding: 4,
    },
    rowContent: {
        flexDirection: "column",
    },

    avatarRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },

    nameRow: {
        flexDirection: "row",
        marginTop: 4,
        gap: 12,
    },

    avatar: {
        width: 52,
        height: 52,
        borderRadius: 26,
        borderWidth: 1,
        backgroundColor: "#E5E7EB",
    },

    friendName: {
        fontSize: 11,
        color: "#111",
        width: 52,          
        textAlign: "center",
    },

    namePlaceholder: {
        width: 52,    
    },

    seeAllButton: {
        alignItems: "center",
        justifyContent: "center",
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: "#4A90E2",
    },

    seeAllText: {
        color: "#fff",
        fontSize: 10,
        fontWeight: "600",
        textAlign: "center",    
    }
});