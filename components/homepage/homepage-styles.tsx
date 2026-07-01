import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        width: "100%",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 50,
        backgroundColor: "yellow"
    },

    cameraPanel: {
        width: 250,
        height: 300,
        backgroundColor: "#fff",
        borderRadius: 30,
        justifyContent: "space-evenly",
        alignItems: "center",
    },

    button: {
        width: 150,
        height: 50,
        borderRadius: 90,
        borderColor: "black",
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
    },
});