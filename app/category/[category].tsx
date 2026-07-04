import {CardType} from '../../lib/types/card';
import {Category} from '../../lib/types/categories';
import {SortOption} from '../../lib/types/sort-options';
import CardCounter from "@/assets/icons/CardCounter.svg";
import Trash from '@/assets/icons/Trash.svg';
import {Card} from '@/components/card';
import CardGrid from '@/components/collection/card-grid';
import CategoryButton from '@/components/collection/category-button';
import CollectionHeader from '@/components/collection/collection-header';
import SearchBar from '@/components/collection/search-bar';
import SearchButton from '@/components/collection/search-button';
import SortDropdown from '@/components/collection/sort-dropdown';
import DeleteButton from '@/components/delete-button';
import EditButton from '@/components/edit-button';
import {CATEGORIES} from "@/constants/categories";
import {cards as initialCards} from "@/constants/dummyCards";
import {LinearGradient} from 'expo-linear-gradient';
import {useFocusEffect, useLocalSearchParams} from 'expo-router';
import {useCallback, useEffect, useState} from 'react';
import {Alert, Modal, Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import {useAuth} from "@/app/(auth)/authContext";

const isCategory = (value: unknown): value is Category => {
    return typeof value === "string" && value in CATEGORIES;
};

export default function CategoryPage() {

    const {category} = useLocalSearchParams<{
        category?: string | string[];
    }>();

    const categoryParam = Array.isArray(category) ? category[0] : category;
    const hasValidCategory = isCategory(categoryParam);
    const key = hasValidCategory ? categoryParam : "standard";
    const theme = CATEGORIES[key];
    const title = theme.name;

    const [selectedCard, setselectedCard] = useState<CardType | null>(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editedCard, setEditedCard] = useState<CardType | null>(null);
    const [cards, setCards] = useState(initialCards);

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


    useFocusEffect(
        useCallback(() => {
            const fetchAllCards = async () => {
                console.log(key)
                const url = `${backendBase}/v1/collections?category=${key}`;

                const response = await fetch(url, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                        "Content-Type": "application/json",
                    },
                });

                if (!response.ok) {
                    await loginWithRefreshToken();
                    throw new Error(`Fetch failed: ${response.status}`);
                }
                const data = await response.json();
                console.log("Fetched cards for category: ",key, data);

                const cards = data.items.map((res: any) => ({
                    id: res.id,
                    name: res.label,
                    number: res.id,
                    category: res.category.toLowerCase(),
                    description: res.card_summary,
                    img: res.image_url,
                }));

                setCards(cards);
            }

            fetchAllCards();
        }, []));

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
    }

    return (
        <LinearGradient
            colors={['#fdd1fb', '#c5faff']}
            style={{flex: 1}}
        >
            <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
                {!hasValidCategory ? null : (
                    <>
                        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                            <View style={styles.iconContainer}>
                                <CategoryButton
                                    category={key}
                                />
                            </View>
                            <CollectionHeader
                                name={title}
                                totalCards={cards.length}
                                category={key}
                                icon={CardCounter}
                            />
                            <View style={styles.controls}>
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
                    </>
                )}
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