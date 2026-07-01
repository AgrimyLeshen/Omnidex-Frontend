import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
        container: {
            height: "100%",
            width: "100%",
            flex: 1,
            justifyContent: "flex-end",
            alignItems: "center",
            backgroundColor: "gray",
            gap: 10,
            paddingBottom: 10,
        },
        headerPill: {
            width: "50%",
            height: "auto",
            backgroundColor: "white",
            justifyContent: "center",
            alignItems: "center",
            padding: 15,
            borderRadius: 25,
        },
        button: {
            width: "50%",
            height: "auto",
            padding: 10,
            backgroundColor: "white",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 25,
        },
        exitButton: {
            width: "auto",
            height: "auto",
            padding: 5,
            backgroundColor: "white",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 25,
        }
    }
)