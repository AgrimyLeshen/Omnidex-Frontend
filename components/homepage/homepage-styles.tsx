import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        width: "100%",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    cameraPanel: {
        width: 250,
        height: 300,
        justifyContent: "space-evenly",
        alignItems: "center",
    },

    button: {
        width: 200,
        height: 60,
        borderRadius: 90,
        borderColor: "black",
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 6,
    },
});