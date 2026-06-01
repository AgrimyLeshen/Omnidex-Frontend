import { CategoryType } from '@/app/types/category';
import { StyleSheet, View } from 'react-native';

export default function CategoryButton({icon: Icon, color, name}: CategoryType) {
    return (
        <View style={[styles.button, {backgroundColor: color}]}>
          <Icon width={64} height={64} />
        </View>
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