import { SvgProps } from "react-native-svg";

export type CollectionType = {
    name: string,
    totalCards: number,
    color: string,
    icon: React.FC<SvgProps>
} 