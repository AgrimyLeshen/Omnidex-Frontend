import { SvgProps } from "react-native-svg";

export type CategoryType = {
    name: string,
    icon: React.FC<SvgProps>,
    color: string
}