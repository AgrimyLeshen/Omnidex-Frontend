import { CardType } from "@/app/types/card";
import CameraIcon from "@/assets/icons/camera_icon.svg";
import { useState } from "react";
import { TouchableOpacity, View } from 'react-native';
import { ThemedText } from "../themed-text";
import { CameraCardPrev } from "./camera/cameraCardPrev";
import { CameraComp } from "./camera/cameraComp";
import { styles } from "./homepage-styles";

export function Homepage() {
    const [showCamera, setShowCamera] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [cardData, setCardData] = useState<CardType | null>(null);

    const closeCamera = (withPreview: boolean = false) => {
        if (withPreview) { setShowPreview(true); console.log('FotoCheck:', cardData); }
        setShowCamera(false);
    };

    const closePreview = () => {
        setCardData(null);
        setShowPreview(false);
    }
    
    return (
        <View style={styles.container}>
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
                    onReturn={closeCamera}
                    setCardData={setCardData}
                />
            )}

            {(!showCamera) && showPreview && cardData && (
                <CameraCardPrev
                    onReturn={closePreview}
                    cardType={cardData}
                />
            )}
        </View>
    );
}