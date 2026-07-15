import { Achievements } from "../../lib/types/achievement";
import { Fonts } from "@/constants/fonts";
import { StyleSheet, View } from "react-native";
import { Image } from "expo-image";
import ProgressBar from "../ui/progressBar";

function AchievementsEntryPreview({icon, isDone, currentProgress, required}:Achievements) {
    return(
        <View style={styles.wrapper}>
            <View style={styles.colStyles}>
                <Image
                    source={isDone ? require('@/assets/images/TaskDone.png') : icon}
                    style={styles.image} 
                    accessibilityLabel="AchievementsEntry Picture"
                >
                </Image>
                <ProgressBar progress={(currentProgress / required) * 100} isTaskDone={isDone} />
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    wrapper: {
        height: 'auto',
        gap: 30,
        flex: 1,
        borderRadius: 10,
        backgroundColor: '#ffffff',
        flexDirection: 'row',
        paddingHorizontal: 2,
        paddingVertical: 2,  
        alignItems: 'center',
        margin: 5,
          
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 2,
        justifyContent: 'center'
    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 3, 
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

})
export default AchievementsEntryPreview;