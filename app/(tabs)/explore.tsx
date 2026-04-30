import FriendTab from "@/components/friend-tab";
import Profile from "@/components/profile";
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";



export default function TabTwoScreen() {
  return (
    <SafeAreaView>
      <View style={style.placeholder}>
        <Profile 
          xp={50} 
          profilePic={require('../../assets/images/among-us-hop-on.gif')}
          name="xX_GOING_HARD_AF_Xx"
        />
        
        <FriendTab></FriendTab>
          
      </View>
    </SafeAreaView>

  )
};

const style = StyleSheet.create({
  placeholder: {
    paddingTop: 90
  }
})