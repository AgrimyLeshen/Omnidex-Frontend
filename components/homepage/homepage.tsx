import { Animated } from 'react-native';
import { CameraComp } from "./camera/cameraComp";
import ScrollView = Animated.ScrollView;

export function Homepage() {
    return (
        <ScrollView>
            <CameraComp></CameraComp>
        </ScrollView>
    );
}