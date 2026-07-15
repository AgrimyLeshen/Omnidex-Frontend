/*
import CategoryPage from "../../app/category/[category]";
import { act, fireEvent, render } from "@testing-library/react-native";
import { Alert } from "react-native";

jest.mock("expo-router", () => ({
    useLocalSearchParams: () => ({
        category: "pflanzen",
    }),
}));

jest.mock("@/components/collection/category-button", () => {
  const React = require("react");
  const { Text } = require("react-native");

  return () => <Text testID="category-button">Category</Text>;
});

jest.mock("@/components/collection/collection-header", () => () => null);

jest.mock("@/components/collection/search-button", () => {
    const React = require("react");
    const { Pressable, Text } = require("react-native");

    return ({ onPress }: any) => (
        <Pressable testID="search-button" onPress={onPress}>
        <Text>Search</Text>
        </Pressable>
    );
});

jest.mock("@/components/collection/search-bar", () => {
    const React = require("react");
    const { TextInput } = require("react-native");
    return ({ value, onChangeText }: any) => (
        <TextInput
        testID="search-bar"
        value={value}
        onChangeText={onChangeText}
        />
    );
});

jest.mock("@/components/collection/sort-dropdown", () => {
    const React = require("react");
    const { Pressable, Text } = require("react-native");

    return ({ onChange }: any) => (
        <Pressable
        testID="sort-dropdown"
        onPress={() => onChange("name-asc")}
        >
        <Text>Sort</Text>
        </Pressable>
    );
});

jest.mock("@/components/collection/card-grid", () => {

    const React = require("react");
    const { Pressable, Text, View } = require("react-native");

    return ({ cards, onCardPress }: any) => (
        <View>
        <Text testID="card-count">{cards.length}</Text>

        {cards.map((card: any) => (
            <Pressable
            key={card.id}
            testID={`card-${card.id}`}
            onPress={() => onCardPress(card)}
            >
            <Text>{card.name}</Text>
            <Text testID={`category-${card.id}`}>
                {card.category}
            </Text>
            </Pressable>
        ))}
        </View>
    );
});

jest.mock("@/components/card", () => {
    
    const React = require("react");
    const { View, Text, Pressable } = require("react-native");

    return {
        Card: ({ category, isEditMode, onCategoryChange }: any) => (
        <View>
            <Text testID="current-category">{category}</Text>

            {isEditMode && (
            <Pressable
                testID="category-technik"
                onPress={() => onCategoryChange("technik")}
            >
                <Text>Technik</Text>
            </Pressable>
            )}
        </View>
        ),
    };
});

jest.mock("@/components/edit-button", () => {

    const React = require("react");
    const { Pressable, Text } = require("react-native");

    return ({ onPress }: any) => (
        <Pressable testID="edit-button" onPress={onPress}>
        <Text>Edit</Text>
        </Pressable>
    );
});

jest.mock("@/components/delete-button", () => {

    const React = require("react");
    const { Pressable, Text } = require("react-native");    

    return ({ handlePress }: any) => (
        <Pressable testID="delete-button" onPress={handlePress}>
        <Text>Delete</Text>
        </Pressable>
    );
});

describe("Catalogue", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("renders without crashing", () => {
        const { toJSON } = render(<CategoryPage />);

        expect(toJSON()).toBeTruthy();
    });

    test("renders category button", () => {
        const { getByTestId } = render(<CategoryPage />);

        expect(getByTestId("category-button")).toBeTruthy();
    }); 

    test("opens search bar", () => {
        const { getByTestId } = render(<CategoryPage />);

        fireEvent.press(getByTestId("search-button"));

        expect(getByTestId("search-bar")).toBeTruthy();
    });

    test("filters cards after entering search text", () => {
        const { getByTestId } = render(<CategoryPage />);

        fireEvent.press(getByTestId("search-button"));
        fireEvent.changeText(getByTestId("search-bar"), "Plant");

        expect(getByTestId("card-count")).toBeTruthy();
    });

    test("changes sort option", () => {
        const { getByTestId } = render(<CategoryPage />);

        fireEvent.press(getByTestId("sort-dropdown"));

        expect(getByTestId("card-count")).toBeTruthy();
    });

    test("opens modal when a card is pressed", () => {
        const { getByTestId } = render(<CategoryPage />);

        fireEvent.press(getByTestId("card-1"));

        expect(getByTestId("edit-button")).toBeTruthy();
    });

    test("updates card category after pressing Done", () => {
        const { getByTestId } = render(<CategoryPage />);

        fireEvent.press(getByTestId("card-1"));

        fireEvent.press(getByTestId("edit-button"));

        fireEvent.press(getByTestId("category-technik"));

        fireEvent.press(getByTestId("edit-button"));

        expect(getByTestId("category-1").props.children).toBe("technik");
    });

    test("deletes a card after confirmation", () => {
        const alertSpy = jest.spyOn(Alert, "alert");

        const { getByTestId, queryByTestId } = render(<CategoryPage />);

        fireEvent.press(getByTestId("card-1"));
        fireEvent.press(getByTestId("edit-button"));
        fireEvent.press(getByTestId("delete-button"));

        expect(alertSpy).toHaveBeenCalled();

        const buttons = alertSpy.mock.calls[0][2];

        act(() => {
            buttons?.[1].onPress?.();
        });

        expect(queryByTestId("card-1")).toBeNull();

        expect(getByTestId("card-count").props.children).toBeGreaterThan(0);

        alertSpy.mockRestore();
    });
});
*/