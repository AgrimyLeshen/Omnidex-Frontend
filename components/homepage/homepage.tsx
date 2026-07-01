import { CardType } from "@/app/types/card";
import CameraIcon from "@/assets/icons/camera_icon.svg";
import { useState } from "react";
import { Animated, TouchableOpacity, View } from 'react-native';
import { ThemedText } from "../themed-text";
import { CameraCardPrev } from "./camera/cameraCardPrev";
import { CameraComp } from "./camera/cameraComp";
import { styles } from "./homepage-styles";

import ScrollView = Animated.ScrollView;

export function Homepage() {
    const [showCamera, setShowCamera] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [cardData, setCardData] = useState<CardType | null>(null);

    const closeCamera = (withPreview: boolean = false) => {
        setShowCamera(false);
        if (withPreview) { setShowPreview(true); }
    };

    const closePreview = () => {
        setCardData(null);
        setShowPreview(false);
    }
    
    return (
        <ScrollView contentContainerStyle={styles.container}>
            {!showCamera && !showPreview && (
                <>
                    <View style={styles.cameraPanel}>
                        <CameraIcon width={150} height={150} />
                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => setShowCamera(true)}
                    >
                        <ThemedText>Lez do it</ThemedText>
                    </TouchableOpacity>
                </>
            )}

            {showCamera && (
                <CameraComp
                    onReturn={() => setShowCamera(false)}
                    setCardData={setCardData}
                />
            )}

            {showPreview && cardData && (
                <CameraCardPrev
                    onReturn={closePreview}
                    cardType={cardData}
                />
            )}
        </ScrollView>
    );
}