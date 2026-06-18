import AchievementsEntry from "@/components/profile/achievements-entry";
import AchievementsTab from "@/components/profile/achievements-tab";
import FriendTab from "@/components/profile/friend-tab";
import Profile from "@/components/profile/profile";
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";


export default function TabTwoScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={style.placeholder}>
        
        <Profile 
          xp={50} 
          profilePic={require('../../assets/images/PICA.jpg')}
          name="xX_GOING_HARD_AF_Xx"
          level={2}
        />
      
        <FriendTab />

        <AchievementsEntry 
          isDone={true} 
          name="Goone 5 mal" 
          xpUser={20}
          xpForAchievement={100}
          xpForAchievementReward={200}
          icon='https://cdn-icons-png.flaticon.com/512/1375/1375106.png'
        />
        
        <AchievementsTab />

      </ScrollView>
    </SafeAreaView>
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
