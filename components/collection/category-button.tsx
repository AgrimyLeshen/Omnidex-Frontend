import { CategoryButtonType } from '@/app/types/category-button';
import { CATEGORIES } from "@/constants/categories";
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

export default function CategoryButton({category}: CategoryButtonType) {

    const theme = CATEGORIES[category];
    const Icon = theme.Icon;

    const  handlePress = () => {
      router.push({
        pathname: '/category/[category]',
        params: {
          category: theme.key,
        }
      })
    }

    return (
      <Pressable onPress={handlePress}>
        <View style={[styles.button, {backgroundColor: theme.colors.primary}]}>
          <Icon width={64} height={64} />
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