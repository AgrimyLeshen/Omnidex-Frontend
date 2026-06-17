import { Achievements } from "@/app/types/achievement";
import { Fonts } from "@/constants/fonts";
import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "../themed-text";
import ProgressBar from "../ui/progressBar";



function AchievementsEntry({name, icon, isDone, xpUser, xpForAchievement, xpForAchievementReward}: Achievements) {
    return(
        <View style={styles.wrapper}>
            <Image 
                source={isDone ? require('@/assets/images/TaskDone.png') : icon} 
                style={styles.image} 
                accessibilityLabel="AchievementsEntry Picture"
            />
            <View style={styles.infoCol}>
                <ThemedText>{name}</ThemedText>
                <ProgressBar progress={(xpUser / xpForAchievement) * 100} isTaskDone={isDone} />
                <ThemedText style={styles.xpForAchievements}>{xpUser}/{xpForAchievement}</ThemedText>
            </View>
            <ThemedText style={styles.xpReward}>+{xpForAchievementReward} EXP</ThemedText>
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        width: "100%",
        marginVertical: 5,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,                       
        borderRadius: 20,
        backgroundColor: '#ffffff',
        paddingHorizontal: 10,
        paddingVertical: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 4,
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 8,
        backgroundColor: '#808080',
    },
    infoCol: {
        flex: 1,                         
        gap: 4,
        justifyContent: 'center',
    },
    xpForAchievements: {
        fontFamily: Fonts.semiBold,
        fontSize: 12,
    },
    xpReward: {
        fontFamily: Fonts.semiBold,
        textAlign: 'right',
    }
})

export default AchievementsEntry