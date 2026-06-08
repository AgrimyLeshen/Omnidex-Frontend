import { Achievements } from "@/app/types/achievement";
import { achievementsData } from "@/constants/dummyDataAchievements";
import { Fonts } from "@/constants/fonts";
import { ArrowRight } from "lucide-react-native";
import { useState } from "react";
import { Modal, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemedText } from "../themed-text";
import AchievementsEntry from "./achievements-entry";
import AchievementsEntryPreview from "./achievements-entry-preview";

function AchievementsTab() {
    const [modalVisible, setModalVisible] = useState(false);
    return(
        <View style={styles.wrapper}>
            <View style={styles.previewSection}>
                <ThemedText style={styles.sectionTitle}>Achievement</ThemedText>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.previewRow}
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
                    
                >
                    <View style={styles.rowContent}>
                        <View style={styles.avatarRow}>
                            {achievementsData.slice(0, 4).map((achievement: Achievements, id: number) => (
                                <AchievementsEntryPreview 
                                    key={id}
                                    xpForAchievement={achievement.xpForAchievement} 
                                    xpUser={achievement.xpUser} 
                                    icon={achievement.icon} 
                                    isDone={achievement.isDone}
                                />
                            ))}
                        </View>     
                    </View>
                </ScrollView>

                <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.seeAllRow} >
                    <ThemedText style={styles.seeAllText}>Mehr <ArrowRight size={16} color="#888" /> </ThemedText>
                </TouchableOpacity>

                <Modal
                    animationType="slide"
                    transparent
                    visible={modalVisible}
                    onRequestClose={() => setModalVisible(false)}
                >
                    <View style={styles.overlay}>
                        <SafeAreaView style={styles.modalContainer}>
                            <View style={styles.header}>
                                <ThemedText style={styles.title}>Achievements</ThemedText>

                                <TouchableOpacity onPress={() => setModalVisible(false)}>
                                    <ThemedText style={styles.closeButton}>✕</ThemedText>
                                </TouchableOpacity>
                            </View>

                            <ScrollView>
                                {achievementsData.map((achievement: Achievements, id: number) => (
                                    <AchievementsEntry
                                        key={id}
                                        name={achievement.name}
                                        isDone={achievement.isDone}
                                        icon={achievement.icon}
                                        xpUser={achievement.xpUser}
                                        xpForAchievement={achievement.xpForAchievement}
                                        xpForAchievementReward={achievement.xpForAchievementReward}
                                    />
                                ))}
                            </ScrollView>
                        </SafeAreaView>
                    </View>
                </Modal>                
            </View>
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
        fontFamily: Fonts.semiBold
    },

    seeAllRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10, 
    }


});

export default AchievementsTab;