import { SvgProps } from "react-native-svg";
import { Category } from "./categories";

export type CollectionType = {
    name: string,
    totalCards: number,
    category: Category,
    icon: React.FC<SvgProps>
} 