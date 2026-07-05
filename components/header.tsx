import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from './themed-text';

export function Header() {

    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.header, { height: insets.top }]}>
            <ThemedText type="headerTitle">Omnidex</ThemedText>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        width: "100%",
        paddingLeft: 30,
        justifyContent: "center",
        alignItems: "flex-start",
    },
});