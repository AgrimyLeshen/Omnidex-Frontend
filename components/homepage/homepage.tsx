import { TabActions, useNavigation } from '@react-navigation/native';
import { Image } from "expo-image";
import { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { CardType } from "../../lib/types/card";
import { ThemedText } from "../themed-text";
import { CameraCardPrev } from "./camera/cameraCardPrev";
import { CameraComp } from "./camera/cameraComp";


export function Homepage() {
    const navigation = useNavigation<any>();
    const [showCamera, setShowCamera] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [cardData, setCardData] = useState<CardType | null>(null);

    const closeCamera = (withPreview: boolean = false) => {
        if (withPreview) { setShowPreview(true); }
        setShowCamera(false);
    };

    const closePreview = () => {
        setCardData(null);
        setShowPreview(false);
    }

    const closeAndContinuePreview = () => {
        setCardData(null);
        setShowPreview(false);
        navigation.dispatch(TabActions.jumpTo('Catalogue'));
    }

    return (
        <View style={styles.container}>
            {!showCamera && !showPreview && (
                <>
                    <View style={styles.cameraPanel}>
                        <Image
                            source={require("../../assets/images/omnidex-ico.png")}
                            style={{ width: 200, height: 200 }}
                        />
                    </View>

                    <TouchableOpacity
                        testID="start-camera-button"
                        style={styles.button}
                        onPress={() => setShowCamera(true)}
                    >
                        <ThemedText style={{ fontSize: 20, fontWeight: "bold" }}>
                            Let&#39;s go!
                        </ThemedText>
                    </TouchableOpacity>
                </>
            )}

            {showCamera && (
                <CameraComp
                    onReturn={closeCamera}
                    setCardData={setCardData}
                />
            )}

            {(!showCamera) && showPreview && cardData && (
                <CameraCardPrev
                    toCollection={closeAndContinuePreview}
                    onReturn={closePreview}
                    cardType={cardData}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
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