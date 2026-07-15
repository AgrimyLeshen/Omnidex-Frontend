import { CategoryButtonType } from '../../lib/types/category-button';
import { CATEGORIES } from "@/constants/categories";
import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, View } from 'react-native';

export default function CategoryButton({category}: CategoryButtonType) {

    const theme = CATEGORIES[category];
    const Icon = theme.Icon;

    const navigation = useNavigation<any>();

    const handlePress = () => {
        const parentNavigation = navigation.getParent();

        if (parentNavigation) {
            parentNavigation.navigate('category/[category]', {
                category: theme.key,
            });
            return;
        }

        navigation.navigate('category/[category]', {
            category: theme.key,
        });
    }

    return (
        <Pressable testID="category-button" onPress={handlePress}>
            <View testID="category-button-container" style={[styles.button, {backgroundColor: theme.colors.primary}]}>
                <Icon testID="category-icon" width={64} height={64} />
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        width: 80,
        height: 80,
        borderRadius: 60,

        justifyContent: 'center',
        alignItems: 'center',

        margin: 8,
    }
})