import {StyleSheet} from "react-native";


export const styles = StyleSheet.create({
        componentContainer: {
            height: "100%",
            width: "100%",
        },

        cameraContainer: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
        },

        card: {
            width: '95%',
            height: '95%',
            backgroundColor: 'white',
            borderRadius: 25,
            overflow: 'hidden',
            flexDirection: 'column',
        },
        camera: {
            flex: 1,
            backgroundColor: '#D3D3D3',
            margin: 20,
            marginBottom: 0,
            borderRadius: 16,
        },
        mainButton: {
            width: 70,
            height: 70,
            borderRadius: 35,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#D9D9D9',
        },
        mainButtonInner: {
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: '#909090',
        },
        image: {
            flex: 1,
            backgroundColor: '#D3D3D3',
            margin: 20,
            marginBottom: 0,
            borderRadius: 16,
        },
        redoControls: {
            position: 'absolute',
            bottom: 48,
            left: '50%',
            display: 'flex',
            flexDirection: 'row',
            transform: [{translateX: '-50%'}],
            gap: 12,
            alignItems: 'center',
        },
        controls: {
            width: "90%",
            alignSelf: "center",
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#BDBDBD",
            borderRadius: 20,
            overflow: "hidden",
            margin: 20,
        },

        controlSide: {
            width: 60,
            justifyContent: "center",
            alignItems: "center",
            paddingVertical: 14,
        },

        controlMiddle: {
            flex: 1,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 8,
            paddingVertical: 14,
        },

        divider: {
            width: 1,
            alignSelf: "stretch",
            backgroundColor: "#BDBDBD",
        },

        repeatButton: {
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            paddingHorizontal: 16,
            paddingVertical: 10,

            borderWidth: 1.5,
            borderColor: "#909090",
            borderRadius: 9999,
        },
        bottomBar: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-evenly",
            paddingVertical: 18,
            paddingHorizontal: 20,
        },
        sideButton: {
            justifyContent: "center",
            alignItems: "center",
            padding: 10,
        },
        shutterButton: {
            width: 76,
            height: 76,
            borderRadius: 38,
            backgroundColor: "#D9D9D9",
            justifyContent: "center",
            alignItems: "center",
        },
        shutterInner: {
            width: 54,
            height: 54,
            borderRadius: 27,
            backgroundColor: "#909090",
        },
    }
)