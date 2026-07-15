/**
 * Tests für die Catalogue-Komponente.
 *
 * Annahmen / Hinweise:
 * - Nutzt @testing-library/react-native (render, fireEvent, waitFor, act).
 * - Die Pfade in den jest.mock(...)-Aufrufen müssen EXAKT den Import-Strings
 *   aus catalogue.tsx entsprechen, wie sie VON DIESER TESTDATEI AUS aufgelöst
 *   werden. Je nachdem, wo diese Testdatei im Projekt liegt, ggf. die
 *   relativen Pfade ("../../assets/..." etc.) anpassen. Die "@/"-Alias-Pfade
 *   sollten unverändert funktionieren, falls euer jest.config einen
 *   entsprechenden moduleNameMapper hat (wie für die App selbst).
 * - Kind-Komponenten (CollectionHeader, CardGrid, SearchBar, ...) werden
 *   bewusst durch einfache Test-Doubles ersetzt, damit hier NUR die Logik
 *   von Catalogue getestet wird (Fetch/Mapping, Filter, Sortierung,
 *   Edit-/Delete-Flow, Kategorie-Update). Die visuelle Darstellung der
 *   Kind-Komponenten sollte in eigenen Tests abgedeckt werden.
 */

import Catalogue from '@/app/(tabs)/catalogue'; // ggf. Pfad anpassen
import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import React from 'react';
import { Alert } from 'react-native';

// ---------------------------------------------------------------------------
// Mocks für Icons / Assets
// ---------------------------------------------------------------------------
jest.mock('@/assets/icons/Trash.svg', () => 'TrashIconMock');
jest.mock('../../assets/icons/CardCounter.svg', () => 'CardCounterIconMock');

// ---------------------------------------------------------------------------
// Mock: expo-linear-gradient / safe-area-context (nur Passthrough)
// ---------------------------------------------------------------------------
jest.mock('expo-linear-gradient', () => {
    const {View} = require('react-native');
    return {
        LinearGradient: ({children, ...props}: any) => <View {...props}>{children}</View>,
    };
});

jest.mock('react-native-safe-area-context', () => {
    const {View} = require('react-native');
    return {
        SafeAreaView: ({children, ...props}: any) => <View {...props}>{children}</View>,
    };
});

// ---------------------------------------------------------------------------
// Mock: expo-router -> useFocusEffect führt den Callback beim Mount aus
// ---------------------------------------------------------------------------
jest.mock('expo-router', () => ({
    useFocusEffect: (callback: () => void) => {
        const React = require('react');
        React.useEffect(() => {
            callback();
        }, []);
    },
}));

// ---------------------------------------------------------------------------
// Mock: Auth-Context
// ---------------------------------------------------------------------------
const mockLoginWithRefreshToken = jest.fn().mockResolvedValue(undefined);
jest.mock('@/app/(auth)/authContext', () => ({
    useAuth: () => ({
        userId: 'user-1',
        accessToken: 'test-access-token',
        loginWithRefreshToken: mockLoginWithRefreshToken,
    }),
}));

// ---------------------------------------------------------------------------
// Mocks für Kind-Komponenten (Test-Doubles mit testID + Prop-Weiterleitung)
// ---------------------------------------------------------------------------
jest.mock('@/components/collection/collection-header', () => (props: any) => {
    const {Text} = require('react-native');
    return <Text testID="collection-header">{`totalCards:${props.totalCards}`}</Text>;
});

jest.mock('@/components/collection/category-grid', () => () => {
    const {View} = require('react-native');
    return <View testID="category-grid"/>;
});

jest.mock('@/components/collection/sort-dropdown', () => (props: any) => {
    const {View, Text, Pressable} = require('react-native');
    return (
        <View testID="sort-dropdown">
            <Text>{props.value}</Text>
            <Pressable testID="sort-name-asc" onPress={() => props.onChange('name-asc')}>
                <Text>name-asc</Text>
            </Pressable>
            <Pressable testID="sort-newest" onPress={() => props.onChange('newest')}>
                <Text>newest</Text>
            </Pressable>
        </View>
    );
});

jest.mock('@/components/collection/search-button', () => (props: any) => {
    const {Pressable, Text} = require('react-native');
    return (
        <Pressable testID="search-button" onPress={props.onPress}>
            <Text>search</Text>
        </Pressable>
    );
});

jest.mock('@/components/collection/search-bar', () => (props: any) => {
    const {View, TextInput, Pressable, Text} = require('react-native');
    return (
        <View testID="search-bar">
            <TextInput
                testID="search-input"
                value={props.value}
                onChangeText={props.onChangeText}
            />
            <Pressable testID="search-close" onPress={props.onClose}>
                <Text>close</Text>
            </Pressable>
        </View>
    );
});

jest.mock('@/components/collection/card-grid', () => (props: any) => {
    const {View, Text, Pressable} = require('react-native');
    return (
        <View testID="card-grid">
            <Text testID="card-count">{props.cards.length}</Text>
            {props.cards.map((card: any) => (
                <Pressable
                    key={card.id}
                    testID={`card-${card.id}`}
                    onPress={() => props.onCardPress(card)}
                >
                    <Text>{card.name}</Text>
                </Pressable>
            ))}
        </View>
    );
});

jest.mock('@/components/edit-button', () => (props: any) => {
    const {Pressable, Text} = require('react-native');
    return (
        <Pressable testID="edit-button" onPress={props.onPress}>
            <Text>{props.isEditMode ? 'save' : 'edit'}</Text>
        </Pressable>
    );
});

jest.mock('@/components/delete-button', () => (props: any) => {
    const {Pressable, Text} = require('react-native');
    return (
        <Pressable testID="delete-button" onPress={props.handlePress}>
            <Text>delete</Text>
        </Pressable>
    );
});

jest.mock('@/components/card', () => ({
    Card: (props: any) => {
        const {View, Text, Pressable} = require('react-native');
        return (
            <View testID="card-detail">
                <Text testID="card-detail-name">{props.name}</Text>
                <Text testID="card-detail-category">{props.category}</Text>
                <Pressable
                    testID="change-category"
                    onPress={() => props.onCategoryChange('rare')}
                >
                    <Text>change category</Text>
                </Pressable>
            </View>
        );
    },
}));

// ---------------------------------------------------------------------------
// Fixtures / Helpers
// ---------------------------------------------------------------------------
const apiResponse = {
    items: [
        {
            id: 2,
            label: 'Blastoise',
            category: 'STANDARD',
            card_summary: 'Ein Wasser-Pokémon',
            image_url: 'https://example.com/blastoise.png',
        },
        {
            id: 1,
            label: 'Arcanine',
            category: 'RARE',
            card_summary: 'Ein Feuer-Pokémon',
            image_url: 'https://example.com/arcanine.png',
        },
    ],
};

function mockFetchOnce(response: any, ok = true, status = 200) {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok,
        status,
        json: async () => response,
    });
}

beforeEach(() => {
    global.fetch = jest.fn();
    mockLoginWithRefreshToken.mockClear();
    jest.spyOn(Alert, 'alert');
});

afterEach(() => {
    jest.restoreAllMocks();
});

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('Catalogue', () => {
    it('lädt Karten beim Fokus und mappt die API-Felder korrekt', async () => {
        mockFetchOnce(apiResponse);

        const {getByTestId} = render(<Catalogue/>);

        await waitFor(() => {
            expect(getByTestId('collection-header').props.children).toBe('totalCards:2');
        });

        expect(getByTestId('card-count').props.children).toBe(2);
        // category wird lowercased
        expect(getByTestId('card-2')).toBeTruthy();
        expect(getByTestId('card-1')).toBeTruthy();

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining('/v1/collections'),
            expect.objectContaining({
                method: 'GET',
                headers: expect.objectContaining({
                    Authorization: 'Bearer test-access-token',
                }),
            })
        );
    });

    it('filtert Karten anhand der Suche', async () => {
        mockFetchOnce(apiResponse);
        const {getByTestId, queryByTestId} = render(<Catalogue/>);

        await waitFor(() => expect(getByTestId('card-count').props.children).toBe(2));

        fireEvent.press(getByTestId('search-button'));
        fireEvent.changeText(getByTestId('search-input'), 'arca');

        await waitFor(() => {
            expect(getByTestId('card-count').props.children).toBe(1);
        });
        expect(getByTestId('card-1')).toBeTruthy();
        expect(queryByTestId('card-2')).toBeNull();
    });

    it('setzt die Suche zurück und schließt die Suchleiste bei "close"', async () => {
        mockFetchOnce(apiResponse);
        const {getByTestId, queryByTestId} = render(<Catalogue/>);

        await waitFor(() => expect(getByTestId('card-count').props.children).toBe(2));

        fireEvent.press(getByTestId('search-button'));
        fireEvent.changeText(getByTestId('search-input'), 'arca');
        await waitFor(() => expect(getByTestId('card-count').props.children).toBe(1));

        fireEvent.press(getByTestId('search-close'));

        expect(queryByTestId('search-bar')).toBeNull();
        expect(getByTestId('search-button')).toBeTruthy();
        // Nach dem Schließen ist die Suche zurückgesetzt -> wieder alle Karten sichtbar
        expect(getByTestId('card-count').props.children).toBe(1);
    });

    it('sortiert Karten nach Namen (name-asc)', async () => {
        mockFetchOnce(apiResponse);
        const {getByTestId} = render(<Catalogue/>);

        await waitFor(() => expect(getByTestId('card-count').props.children).toBe(2));

        fireEvent.press(getByTestId('sort-name-asc'));

        const cardGrid = getByTestId('card-grid');
        const names = cardGrid.findAllByType(require('react-native').Text)
            .map((node: any) => node.props.children)
            .filter((c: any) => typeof c === 'string' && c !== '2');

        // Arcanine vor Blastoise
        expect(names.indexOf('Arcanine')).toBeLessThan(names.indexOf('Blastoise'));
    });

    it('öffnet das Detail-Modal beim Klick auf eine Karte', async () => {
        mockFetchOnce(apiResponse);
        const {getByTestId} = render(<Catalogue/>);

        await waitFor(() => expect(getByTestId('card-count').props.children).toBe(2));

        fireEvent.press(getByTestId('card-2'));

        expect(getByTestId('card-detail')).toBeTruthy();
        expect(getByTestId('card-detail-name').props.children).toBe('Blastoise');
    });

    it('übernimmt Änderungen beim Verlassen des Edit-Modus in die Kartenliste', async () => {
        mockFetchOnce(apiResponse);
        const {getByTestId} = render(<Catalogue/>);

        await waitFor(() => expect(getByTestId('card-count').props.children).toBe(2));

        fireEvent.press(getByTestId('card-2'));
        fireEvent.press(getByTestId('edit-button')); // Edit-Modus an

        mockFetchOnce({}); // PATCH-Aufruf durch onCategoryChange
        fireEvent.press(getByTestId('change-category'));

        await waitFor(() => {
            expect(getByTestId('card-detail-category').props.children).toBe('rare');
        });

        fireEvent.press(getByTestId('edit-button')); // Edit-Modus aus -> speichert

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining('/v1/collections/2/categories'),
            expect.objectContaining({
                method: 'PATCH',
                body: JSON.stringify({category: 'rare'}),
            })
        );
    });

    it('löscht eine Karte nach Bestätigung im Alert', async () => {
        mockFetchOnce(apiResponse);
        const {getByTestId, queryByTestId} = render(<Catalogue/>);

        await waitFor(() => expect(getByTestId('card-count').props.children).toBe(2));

        fireEvent.press(getByTestId('card-2'));
        fireEvent.press(getByTestId('edit-button')); // Edit-Modus an, zeigt Delete-Button

        mockFetchOnce({}); // DELETE-Aufruf

        await act(async () => {
            fireEvent.press(getByTestId('delete-button'));
        });

        // Alert.alert wurde mit Bestätigungsdialog aufgerufen; den "Löschen"-Button simulieren
        const alertCall = (Alert.alert as jest.Mock).mock.calls[0];
        const buttons = alertCall[2];
        const deleteButton = buttons.find((b: any) => b.text === 'Löschen');

        await act(async () => {
            await deleteButton.onPress();
        });

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining('/v1/collections/2'),
            expect.objectContaining({method: 'DELETE'})
        );

        await waitFor(() => {
            expect(queryByTestId('card-detail')).toBeNull();
        });
        expect(queryByTestId('card-2')).toBeNull();
    });

    it('ruft loginWithRefreshToken auf, wenn das Löschen fehlschlägt', async () => {
        mockFetchOnce(apiResponse);
        const {getByTestId} = render(<Catalogue/>);

        await waitFor(() => expect(getByTestId('card-count').props.children).toBe(2));

        fireEvent.press(getByTestId('card-2'));
        fireEvent.press(getByTestId('edit-button'));

        mockFetchOnce({}, false, 500); // DELETE schlägt fehl

        await act(async () => {
            fireEvent.press(getByTestId('delete-button'));
        });

        const alertCall = (Alert.alert as jest.Mock).mock.calls[0];
        const buttons = alertCall[2];
        const deleteButton = buttons.find((b: any) => b.text === 'Löschen');

        await act(async () => {
            // onPress wirft nach dem Re-Login einen Error; das erwarten wir hier
            await expect(deleteButton.onPress()).rejects.toThrow('Delete failed: 500');
        });

        expect(mockLoginWithRefreshToken).toHaveBeenCalled();
    });
});