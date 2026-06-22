import { Category } from "./categories";

export type CardType = {
    name: string, 
    id: number,
    number: string,
    img: string, // ist temporär hier muss dann der Typ vom aufgenommenen Foto rein
    description: string,
    category: Category,
    size?: "full" | "grid",
    onPress?: () => void,
    isEditMode?: boolean,
    onCategoryChange?: (category: Category) => void,
}