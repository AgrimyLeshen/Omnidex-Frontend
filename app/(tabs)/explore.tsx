import { Animated } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Homepage } from "../../components/homepage/homepage";
import ScrollView = Animated.ScrollView;

export default function TabTwoScreen() {
    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <ScrollView>
                    <Homepage></Homepage>
                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
