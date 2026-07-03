import {StyleSheet} from "react-native";


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "gray",
        gap: 10,
        padding: 10,
    },

    buttonRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },

    button: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 25,
    },

    exitButton: {
        padding: 5,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 25,
    },
});