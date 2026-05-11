import { Profil } from "@/app/types/profile";
import { Fonts } from "@/constants/fonts";
import { ArrowRight } from 'lucide-react-native';
import { useState } from "react";
import {
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FriendEntry from "./friend-entry";
import { ThemedText } from "./themed-text";

export default function FriendTab() {
    const [modalVisible, setModalVisible] = useState(false);
    const customData: Profil[] = require('@/assets/images/dummyDataFriends.json');

    const images: Record<string, any> = {
        FriendPic: require('@/assets/images/FriendPic.gif'),
    };

    return (
        <View style={styles.wrapper}>
            <View style={styles.previewSection}>
                <ThemedText style={styles.sectionTitle}>Freunde</ThemedText>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.previewRow}
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
                    
                >
                    <View style={styles.rowContent}>
                        <View style={styles.avatarRow}>
                            {customData.slice(0, 4).map((friend: Profil) => (
                                <View key={friend.id} style={styles.friendItem}>
                                    <Image
                                        key={friend.id}
                                        source={images[friend.profilePic] ?? images.FriendPic}
                                        style={styles.avatar}
                                    />
                                    <ThemedText>{friend.name}</ThemedText>
                                </View>
                            ))}
                        </View>

                        <TouchableOpacity
                            onPress={() => setModalVisible(true)} style={styles.seeAllRow}
                        >
                            <ThemedText style={styles.seeAllText}>Mehr <ArrowRight size={16} color="#888" /> </ThemedText>
                            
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

                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <ThemedText style={styles.closeButton}>✕</ThemedText>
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
        alignItems: 'center',
        justifyContent: 'center',
        height:'auto',

    },

    previewSection: {
        width: "90%",
        padding: 10,
        borderRadius: 16,
        backgroundColor: "#fff",
        display:'flex',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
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

    previewRowContent: {      
        justifyContent: 'center',
        alignItems: 'center',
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
        fontSize: 20,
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
        alignItems:'center',
        justifyContent:'center',
        gap: 18, 
        width: '100%' 
    },

    rowContainerStyle: {
        alignItems:'center',
        justifyContent:'center'
    },

    avatar: {
        width: 60,
        height: 60,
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
    },

    seeAllRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10, 
    }


});