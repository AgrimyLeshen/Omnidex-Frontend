import Trash from '@/assets/icons/Trash.svg';
import {Card} from '@/components/card';
import CardGrid from '@/components/collection/card-grid';
import CategoryGrid from '@/components/collection/category-grid';
import CollectionHeader from '@/components/collection/collection-header';
import SearchBar from '@/components/collection/search-bar';
import SearchButton from '@/components/collection/search-button';
import SortDropdown from '@/components/collection/sort-dropdown';
import DeleteButton from '@/components/delete-button';
import EditButton from '@/components/edit-button';
import {LinearGradient} from 'expo-linear-gradient';
import {useCallback, useState} from 'react';
import {Alert, Modal, Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import CardCounter from "../../assets/icons/CardCounter.svg";
import {CardType} from '../../lib/types/card';
import {SortOption} from '../../lib/types/sort-options';
import {useFocusEffect} from "expo-router";
import {useAuth} from "@/app/(auth)/authContext";
import {Category} from "@/lib/types/categories";
import { useRef } from "react";


export default function Catalogue() {

    const [selectedCard, setselectedCard] = useState<CardType | null>(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editedCard, setEditedCard] = useState<CardType | null>(null);
    const [cards, setCards] = useState<CardType[]>([]);
    const cacheRef = useRef<CardType[] | null>(null);

    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState<SortOption>("newest");
    const {userId, accessToken, loginWithRefreshToken} = useAuth();
    const backendBase = process.env.EXPO_PUBLIC_BACKEND_URL;


    const closeModal = () => {
        setselectedCard(null);
        setEditedCard(null);
        setIsEditMode(false);
    };

    const handleEditPress = () => {
        if (isEditMode && editedCard) {
            setCards(prev =>
                prev.map(card => card.id === editedCard.id ? editedCard : card)
            );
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
                    onPress: async () => {
                        const response = await fetch(`${backendBase}/v1/collections/${editedCard?.id}`, {
                            method: "DELETE",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${accessToken}`,
                            }
                        });
                        if (!response.ok) {
                            await loginWithRefreshToken();
                            throw new Error(`Delete failed: ${response.status}`);
                        }
                        setCards(prev => prev.filter(card => card.id !== editedCard.id));
                        cacheRef.current = null;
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

    const closeSearch = () => {
        setIsSearchOpen(false);
        setSearch("");
    };

    const updateCard = async (category: Category) => {
        console.log("Changing category")
        console.log("category: ", category)
        console.log("editedCard: ", editedCard)
        const response = await fetch(`${backendBase}/v1/collections/${editedCard?.id}/categories`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({
                "category": category,
            })
        });
        if (!response.ok) {
            await loginWithRefreshToken();
            throw new Error(`Fetch failed: ${response.status}`);
        }
        cacheRef.current = null;
    }


    useFocusEffect(
        useCallback(() => {

            const fetchAllCards = async () => {

                const url = `${backendBase}/v1/collections`;

                const response = await fetch(url, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                        "Content-Type": "application/json",
                    },
                });

                if (!response.ok) {
                    throw new Error(`Fetch failed: ${response.status}`);
                }

                const data = await response.json();

                const mapped = data.items.map((res: any) => ({
                    id: res.id,
                    name: res.label,
                    number: res.id,
                    category: res.category.toLowerCase(),
                    description: res.card_summary,
                    img: res.image_url,
                }));
                cacheRef.current = mapped;

                setCards(mapped);
            };

            fetchAllCards();
        }, [])
    );

    return (
        <LinearGradient
            colors={['#fdd1fb', '#c5faff']}
            style={{flex: 1}}
        >
            <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    <CollectionHeader
                        name="Collection"
                        totalCards={cards.length}
                        category='standard'
                        icon={CardCounter}
                    />
                    <CategoryGrid/>
                    <View testID='controls' style={styles.controls}>
                        <SortDropdown
                            value={sortBy}
                            onChange={setSortBy}
                        />
                        {isSearchOpen ? (
                            <View style={{flex: 1}}>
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
                        onCardPress={(card) => {
                            setselectedCard(card);
                            setEditedCard(card)
                        }}
                    />
                </ScrollView>
                <Modal
                    testID='card-modal'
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
                                        onCategoryChange={(newCategory) => {
                                            setEditedCard(prev => prev ? {
                                                ...prev,
                                                category: newCategory,
                                            } : null)
                                            updateCard(newCategory)
                                        }
                                        }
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
        paddingBottom: 0,
        gap: 16
    },

    cardGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: 16
    },

    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center"
    },
    cardWrapper: {
        alignItems: "center",
        width: "100%",
        transform: [{scale: 0.9}],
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