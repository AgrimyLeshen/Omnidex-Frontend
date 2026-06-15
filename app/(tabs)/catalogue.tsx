import CardGrid from '@/components/collection/card-grid';
import CategoryGrid from '@/components/collection/category-grid';
import CollectionHeader from '@/components/collection/collection-header';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import CardCounter from "../../assets/icons/CardCounter.svg";

export default function Catalogue() {
  return (
    <SafeAreaView style ={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator = {false}>
        <CollectionHeader
          name= "Collection"
          totalCards={234}
          category='standard'
          icon= {CardCounter}
        />
        <CategoryGrid/>
        <CardGrid/>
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