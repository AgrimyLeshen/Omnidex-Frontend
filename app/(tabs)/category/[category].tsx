import { CardType } from '@/app/types/card';
import { Category } from '@/app/types/categories';
import { SortOption } from '@/app/types/sort-options';
import CardCounter from "@/assets/icons/CardCounter.svg";
import Trash from '@/assets/icons/Trash.svg';
import { Card } from '@/components/card';
import CardGrid from '@/components/collection/card-grid';
import CategoryButton from '@/components/collection/category-button';
import CollectionHeader from '@/components/collection/collection-header';
import SearchBar from '@/components/collection/search-bar';
import SearchButton from '@/components/collection/search-button';
import SortDropdown from '@/components/collection/sort-dropdown';
import DeleteButton from '@/components/delete-button';
import EditButton from '@/components/edit-button';
import { CATEGORIES } from "@/constants/categories";
import { cards as initialCards } from "@/constants/dummyCards";
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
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

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  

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
  
  const handleDeletePress = () => {
    if (!editedCard) return;
    Alert.alert('Karte löschen', `Möchtest du "${editedCard.name}" wirklich löschen?`,
      [
        {
          text: 'Abbrechen',
          style: 'cancel',
        },
        {
          text: 'Löschen',
          style: 'destructive',
          onPress: () => {setCards(prev => prev.filter(card => card.id !== editedCard.id));
            closeModal();
          },
        },
      ]
    );
  };

  const filteredCards = [...cards]
    .filter(card => card.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "name-asc") {
        return a.name.localeCompare(b.name);
      }
      return b.id - a.id;
  });

  const closeSearch = () => {setIsSearchOpen(false); setSearch("");};


  //hier fetch nach spezifischer Kategorie via category const
  //um nur gewollte Karten anzuzeigen

  return (
    <LinearGradient
      colors={['#fdd1fb', '#c5faff']}
      style={{ flex: 1 }}
    >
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
            <View style={styles.controls}>
              <SortDropdown
                value={sortBy}
                onChange={setSortBy}
              />
              {isSearchOpen ? (
                <View style={{ flex: 1 }}>
                  <SearchBar
                    value={search}
                    onChangeText={setSearch}
                    onClose={() => setIsSearchOpen(false)}
                  />
                </View>
              ) : (
                <SearchButton
                  onPress={() => setIsSearchOpen(true)}
                />
              )}
            </View>
            <CardGrid
              cards={filteredCards}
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
                <View style={styles.cardWrapper}>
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
                  {isEditMode && (
                    <View style={styles.deleteContainer}>
                      <DeleteButton
                        Icon={Trash}
                        handlePress={handleDeletePress}
                      />
                    </View>
                  )}
                </View>
              </>
            )}
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    paddingTop: 20,
    paddingHorizontal: 16,
    paddingBottom: 40,
    gap: 16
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
    rowGap: 16
  },

  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  },

  cardWrapper: {
    alignItems: "center"
  },

  editContainer: {
    alignSelf: "flex-end",
    margin: 12
  },

  deleteContainer: {
    marginTop: 12
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  } 
})