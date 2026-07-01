import { Homepage } from '@/components/homepage/homepage';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={['#fdd1fb', '#c5faff']}
      style={{ flex: 1 }}
    >
      <Homepage />
    </LinearGradient>
  );
}