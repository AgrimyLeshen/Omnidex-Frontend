import { CATEGORIES } from '@/constants/categories';
import { StyleSheet, View } from 'react-native';
import CategoryButton from './category-button';

export default function CategoryGrid(){
    return(
        <View style = {styles.container}>
            {Object.values(CATEGORIES)
                .filter(category => category.key !== 'standard')
                .map(category => (
                <CategoryButton
                    key={category.key}
                    category={category.key}
                />
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',

    borderRadius: 28,

    paddingVertical: 18,
    paddingHorizontal: 12,

    flexDirection: 'row',
    flexWrap: 'wrap',

    justifyContent: 'space-evenly',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,

    elevation: 4,
  },
});