import AchievementsEntry from "@/components/profile/achievements-entry";
import AchievementsTab from "@/components/profile/achievements-tab";
import FriendTab from "@/components/profile/friend-tab";
import Profile from "@/components/profile/profile";
import {LinearGradient} from 'expo-linear-gradient';
import {ScrollView, StyleSheet} from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import {useAuth} from "@/app/(auth)/authContext"
import {useCallback, useEffect, useState} from "react";
import {useFocusEffect} from "expo-router";
import {Achievements} from "@/lib/types/achievement";


type UserProfile = {
    id: number;
    name: string;
    profile_picture_key: string;
    email: string;
    friend_code: string;
}
type Achievement = {
    id: number;
    name: string;
    icon: string;
    current_progress: number;
    required: number;
    achievement_reward: number;
}

export default function TabTwoScreen() {
    const {userId, accessToken, loginWithRefreshToken} = useAuth();
    const backendBase = process.env.EXPO_PUBLIC_BACKEND_URL;

    const [user, setUser] = useState<UserProfile | null>(null);
    const [achievements, setAchievement] = useState<Achievement | null>(null);
    const [xp, setXp] = useState(0);
    useFocusEffect(
        useCallback(() => {
                const fetchUserProfile = async () => {
                    if (userId == null) return;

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
                        setUser(data.user);
                        console.log("User profile:", data.user);
                    } catch (error) {
                        console.error("Error fetching user profile:", error);
                    }
                };

                const fetchAchievementProgress = async () => {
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
                            throw new Error("Failed to fetch achievements");
                            loginWithRefreshToken();
                        }

                        const data = await response.json();
                        achievements = data.achievements;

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
                        progress = data["achievement progress"];
                        console.log("Progress:", progress);

                    } catch (error) {
                        console.error("Error fetching achievements:", error);
                    }

                    const merged: Achievements[] = achievements.map((a: {
                        id: any;
                        name: any;
                        required: any;
                        icon: any;
                        achievementReward: any;
                    }) => {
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
                    let xp = 0
                    console.log("Progress for xp:", progress);
                    merged.forEach((x) => {
                        if (!x.isDone) return;
                        xp += x.achievementReward ? x.achievementReward : 0;
                    })
                    setXp(xp)


                }

                const fetchTopAchievement = async () => {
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
                            throw new Error("Failed to fetch achievements");
                            loginWithRefreshToken();
                        }

                        const data = await response.json();
                        achievements = data.achievements;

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
                        progress = data["achievement progress"];
                        console.log("Progress:", progress);

                    } catch (error) {
                        console.error("Error fetching achievements:", error);
                    }

                    let best = null
                    let bestRemaining = Infinity

                    for (const a of achievements) {
                        const p = progress.find((x: { achievement_id: any; }) => x.achievement_id === a.id)
                        if (p?.isDone) continue

                        const current = p?.currentProgress ?? 0
                        const remaining = a.required - current

                        if (remaining < bestRemaining) {
                            bestRemaining = remaining
                            best = {
                                ...a,
                                achievement_reward: a.achievementReward,
                                current_progress: current,
                            }
                        }
                    }

                    console.log("Closest achievement:", best)
                    setAchievement(best)
                }

                fetchUserProfile();
                fetchAchievementProgress();
                fetchTopAchievement();
            }
            ,
            []
        ))
    ;


    return (
        <LinearGradient
            colors={['#fdd1fb', '#c5faff']}
            style={{flex: 1}}
        >
            <SafeAreaView style={{flex: 1}}>
                <ScrollView contentContainerStyle={style.placeholder}>

                    <Profile
                        xp={xp % 100}
                        profilePic={
                            user?.profile_picture_key
                                ? {uri: user.profile_picture_key}
                                : require("../../assets/images/PICA.jpg")
                        }
                        name={user?.name ?? "Loading..."}
                        level={Math.floor(xp / 100)}
                    />

                    <FriendTab/>

                    <AchievementsEntry
                        isDone={false}
                        name={achievements?.name ?? "Loading..."}
                        currentProgress={achievements?.current_progress ?? 0}
                        required={achievements?.required ?? 0}
                        achievementReward={achievements?.achievement_reward ?? 0}
                        icon={achievements?.icon ?? ""}
                    />
                    <AchievementsTab/>
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}
const style = StyleSheet.create({
    placeholder: {
        paddingTop: 90,
        gap: 15,
        justifyContent: 'center',
        marginHorizontal: 16,
        alignItems: 'center',
    }
})
