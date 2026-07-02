import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        width: "100%",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 50,
    },
    loginPanel: {
        width: "80%",
        height: "auto",
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 20,
        borderRadius: 30,
        gap: 20,
    },
    titleArea: {
        height: "auto",
    },
    registerPanel: {
        width: "80%",
        height: "50%",
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 30,
        gap: 20,
    },
    inputBlock: {
        width: "100%",
        paddingHorizontal: 20
    },
    commitButton: {
        width: "50%",
        height: "auto",
        padding: 10,
        backgroundColor: "#D9D9D9",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 25,
    },
    googleButton: {
        width: "auto",
        height: "auto",
        padding: 10,
        backgroundColor: "#000000",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 12,
        gap: 10,
    },
    switchArea: {
        flexDirection: 'column',
        gap: 4,
    },
    switchButton: {
        width: "auto",
        height: "auto",
        justifyContent: "center",
        alignItems: "center",
    },
    input: {
        width: '100%',
        height: 50,
        borderRadius: 12,
        paddingHorizontal: 16,
        backgroundColor: '#D9D9D9',
        fontSize: 16,
    },
});