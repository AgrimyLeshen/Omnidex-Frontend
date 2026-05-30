import { Achievements } from "@/app/types/achievement";
import { Fonts } from "@/constants/fonts";
import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "../themed-text";
import ProgressBar from "../ui/progressBar";


function AchievementsEntry({name, icon, isDone, xpUser, xpForAchievement, xpForAchievementReward}:Achievements) {
    return(
        <View style={styles.wrapper}>
            
            <View style={styles.colStyles}>
                <Image 
                    source={isDone ? require('@/assets/images/TaskDone.png') : icon} 
                    style={styles.image} 
                    accessibilityLabel="AchievementsEntry Picture"
                >
                </Image>
                <View>
                    <ProgressBar progress={(xpUser / xpForAchievement) * 100} isTaskDone={isDone} />
                    <ThemedText style={styles.xpForAchievements}>{xpUser}/{xpForAchievement}</ThemedText>
                </View>
               
            </View>

            <View style={styles.colStyles}>
                <ThemedText>Aufgabe: {name}</ThemedText>
                <ThemedText style={styles.xpReward}>+{xpForAchievementReward} EXP</ThemedText>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    wrapper: {
        width: '90%',
        height: 'auto',
        gap: 30,
        borderRadius: 20,
        backgroundColor: '#ffffff',
        flexDirection: 'row',
        paddingHorizontal: 10,
        paddingVertical: 10,  
        alignItems: 'center',
        margin:5,
          
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 4,
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 8, 
        backgroundColor: '#808080'
    },
    xpForAchievements: {
        fontFamily: Fonts.semiBold,
        textAlign: 'center',   
    },
    colStyles: {
        padding: 4,
        gap: 5,
        justifyContent: 'center',        
    },
    xpReward: {
        fontFamily: Fonts.semiBold,
        textAlign: 'left'
    }
})
export default AchievementsEntry;