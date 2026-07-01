import { CardType } from "@/app/types/card";
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity, View } from 'react-native';
import { Card } from "../../card";

type CameraCardPreviewProps = {
    onReturn: () => void;
    cardType: CardType | null;
};

export function CameraCardPrev({onReturn, cardType}: CameraCardPreviewProps) {
    if (cardType === null) {
        return;
    }

    return (
        <View>
            <Card {...cardType}/>
            <TouchableOpacity onPress={onReturn}>
                <Ionicons name="close" size={32} color="#333"/>
            </TouchableOpacity>
        </View>
        
    )
}

