import { CardType } from "../../lib/types/card";
import { useRouter } from 'expo-router';
import { CameraIcon } from "lucide-react-native";
import { useState } from "react";
import { TouchableOpacity, View } from 'react-native';
import { ThemedText } from "../themed-text";
import { CameraCardPrev } from "./camera/cameraCardPrev";
import { CameraComp } from "./camera/cameraComp";
import { styles } from "./homepage-styles";

export function Homepage() {
    const router = useRouter();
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
        router.push('/catalogue');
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
                        <ThemedText>Let&#39;s do it</ThemedText>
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
/*

                    
*/