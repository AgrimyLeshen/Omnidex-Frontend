import { CardType } from "../../lib/types/card";
import { useRouter } from 'expo-router';
import { CameraIcon } from "lucide-react-native";
import { useState } from "react";
import { TouchableOpacity, View } from 'react-native';
import { ThemedText } from "../themed-text";
import { CameraCardPrev } from "./camera/cameraCardPrev";
import { CameraComp } from "./camera/cameraComp";
import { styles } from "./homepage-styles";
import { Image } from "expo-image";
import {TabActions, useNavigation} from '@react-navigation/native';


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
/*

                    
*/