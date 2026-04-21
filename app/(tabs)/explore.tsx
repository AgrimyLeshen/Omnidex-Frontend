import {Animated} from 'react-native';

import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import ScrollView = Animated.ScrollView;
import {CameraPage, CameraPageRedo} from "@/components/camera/camera-page";

export default function TabTwoScreen() {
    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <ScrollView>
                    <CameraPage></CameraPage>
                    <CameraPageRedo></CameraPageRedo>
                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
