import { CardType } from '@/app/types/card';
import { Category } from '@/app/types/categories';
import CardCounter from "@/assets/icons/CardCounter.svg";
import { Card } from '@/components/card';
import CardGrid from '@/components/collection/card-grid';
import CategoryButton from '@/components/collection/category-button';
import CollectionHeader from '@/components/collection/collection-header';
import EditButton from '@/components/edit-button';
import { CATEGORIES } from "@/constants/categories";
import { cards as initialCards } from "@/constants/dummyCards";
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";



export default function CategoryPage() {

  const { category } = useLocalSearchParams<{
    category: Category;
  }>();
  const theme = CATEGORIES[category];
  const title = theme.name;

  const [selectedCard, setselectedCard] = useState<CardType | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedCard, setEditedCard] = useState<CardType | null>(null);
  const [cards, setCards] = useState(initialCards);
  

  const closeModal = () => {
  setselectedCard(null);
  setEditedCard(null);
  setIsEditMode(false);
  };

  const handleEditPress = () => {
    if (isEditMode && editedCard) {
      setCards(prev => prev.map(card => card.id === editedCard.id ? editedCard : card));
    }
    setIsEditMode(prev => !prev);
  };
  

  //hier fetch nach spezifischer Kategorie via category const
  //um nur gewollte Karten anzuzeigen

  return (
    <SafeAreaView style ={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator = {false}>
        <View style ={styles.iconContainer}>
          <CategoryButton
            category={category as Category}
          />
        </View>
          <CollectionHeader
            name= {title}
            totalCards={234}
            category={category as Category}
            icon= {CardCounter}
          />
          <CardGrid
            cards={cards}
            onCardPress={(card) => {setselectedCard(card); setEditedCard(card)}}
          />
      </ScrollView>
      <Modal
        visible={!!editedCard}
        transparent
        animationType='fade'
        onRequestClose={closeModal}
      >
        <View style={styles.overlay}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={closeModal}
          />
          {editedCard && (
            <>
              <View style={styles.editContainer}>
                <EditButton
                  isEditMode={isEditMode}
                  onPress={handleEditPress}
                />
              </View>
              <Card
                {...editedCard}
                size="full"
                isEditMode={isEditMode}
                onCategoryChange={(newCategory) => setEditedCard( prev => prev? {...prev, category: newCategory,}: null)}
              />
            </>
          )}
        </View>
      </Modal>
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

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center"
  },

  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },

  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  editContainer: {
    position: 'absolute',
    top: 110,
    right: 30,
    zIndex: 100,
    paddingBottom: 8
  },
})