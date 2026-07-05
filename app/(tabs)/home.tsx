import { Homepage } from '@/components/homepage/homepage';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={['#fdd1fb', '#c5faff']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{flex: 1}} edges={['top']}>
        <Homepage />
      </SafeAreaView>
    </LinearGradient>
  );
}