import { Category } from '@/app/types/categories';
import CardCounter from "@/assets/icons/CardCounter.svg";
import CategoryButton from '@/components/collection/category-button';
import CollectionHeader from '@/components/collection/collection-header';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

export default function CategoryPage() {

  const { category } = useLocalSearchParams<{
    category: Category;
  }>();
  

  return (
    <SafeAreaView style ={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator = {false}>
        <CategoryButton
          category={category as Category}
        />
        <CollectionHeader
          name= "Collection"
          totalCards={234}
          category={category as Category}
          icon= {CardCounter}
        />
      </ScrollView>
    </SafeAreaView>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#DDF5FF',
  },

  content: {
    paddingTop: 20,
    paddingHorizontal: 16,
    paddingBottom: 40,
    gap: 16,
  },

  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },
})