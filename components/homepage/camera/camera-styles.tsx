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
        controls: {
            flexDirection: 'row',
            alignItems: 'center',
            left: '50%',
            transform: [{translateX: '-50%'}],
            justifyContent: 'center',
            paddingVertical: 20,
            gap: 60,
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

        //RedoComp

        image: {
            flex: 1,
            backgroundColor: '#D3D3D3',
            margin: 20,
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
        repeatButton: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            borderRadius: 16,
            borderWidth: 3,
            padding: 6
        }
    }
)