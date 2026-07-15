import { Achievements } from "../../lib/types/achievement";
import { achievementsData } from "@/constants/dummyDataAchievements";
import { Fonts } from "@/constants/fonts";
import { ArrowRight, X } from "lucide-react-native";
import {useCallback, useEffect, useState} from "react";
import { Modal, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemedText } from "../themed-text";
import AchievementsEntry from "./achievements-entry";
import AchievementsEntryPreview from "./achievements-entry-preview";
import {useAuth} from "@/app/(auth)/authContext";
import {useFocusEffect} from "expo-router";

function AchievementsTab() {
    const [modalVisible, setModalVisible] = useState(false);
    const {userId, accessToken, loginWithRefreshToken} = useAuth();
    const backendBase = process.env.EXPO_PUBLIC_BACKEND_URL;
    const [achievements, setAchievements] = useState<Achievements[]>([]);
    useFocusEffect(
        useCallback(() => {
        const assembleAchievements = async () => {
            let achievements = []
            let progress = []

            try {
                const response = await fetch(`${backendBase}/v1/achievements`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                        "Content-Type": "application/json",
                    },
                });

                if (!response.ok) {
                    await loginWithRefreshToken();
                    throw new Error("Failed to fetch achievements");
                }

                const data = await response.json();
                achievements = data

            } catch (error) {
                console.error("Error fetching achievements:", error);
            }

            try {
                const response = await fetch(`${backendBase}/v1/achievements/progress`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                        "Content-Type": "application/json",
                    },
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch achievements");
                    loginWithRefreshToken();
                }

                const data = await response.json();
                progress = data
                console.log("Progress:", progress);

            } catch (error) {
                console.error("Error fetching achievements:", error);
            }

            const merged: Achievements[] = achievements.map((a: { id: any; name: any; required: any; icon: any; achievementReward: any; }) => {
                const p = progress.find((x: { achievement_id: any; }) => x.achievement_id === a.id);

                return {
                    name: a.name,
                    required: a.required,
                    icon: a.icon,
                    achievementReward: a.achievementReward,
                    currentProgress: p?.currentProgress ?? 0,
                    isDone: p?.isDone ?? false,
                };
            });
            setAchievements(merged);
        }

        assembleAchievements();
    }, []));

    return(
        <View style={styles.wrapper}>
            <View style={styles.previewSection}>
                <ThemedText style={styles.sectionTitle}>Achievement</ThemedText>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.previewRow}
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 10, }}
                    
                >
                    <View style={styles.rowContent}>
                        <View style={styles.achievementRow}>
                            {achievements.slice(0, 4).map((achievement: Achievements, id: number) => (
                                <AchievementsEntryPreview 
                                    key={id}
                                    {...achievement}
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

                                <TouchableOpacity onPress={() => setModalVisible(false)} testID="close-button">
                                    <ThemedText style={styles.closeButton}> <X /> </ThemedText>
                                </TouchableOpacity>
                            </View>

                            <ScrollView>
                                {achievements.map((achievement: Achievements, id: number) => (
                                    <AchievementsEntry
                                        key={id}
                                        {...achievement}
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
    },

    previewSection: {
        width: "100%",
        marginBottom: 10,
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

    achievementRow: {
        flexDirection: "row",
        alignItems:'center',
        justifyContent:'center',
        gap: 6, 
        width: '100%' 
    },

    rowContainerStyle: {
        alignItems:'center',
        justifyContent:'center'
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