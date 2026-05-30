import { CategoryType } from '@/app/types/category';
import { StyleSheet, View } from 'react-native';

export default function CategoryButton({icon, color, name}: CategoryType) {
    return (
        <View style={[styles.button, {backgroundColor: color}]}>{icon}</View>
    );
}

const styles = StyleSheet.create({
  button: {
    width: 58,
    height: 58,
    borderRadius: 29,

    justifyContent: 'center',
    alignItems: 'center',

    margin: 8,
  }
})