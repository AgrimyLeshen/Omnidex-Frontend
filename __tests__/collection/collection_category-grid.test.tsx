import CategoryGrid from "@/components/collection/category-grid";
import { CATEGORIES } from "@/constants/categories";
import { render } from "@testing-library/react-native";
import React from "react";

jest.mock("@react-navigation/native", () => ({
    useNavigation: () => ({
        getParent: () => ({
            navigate: jest.fn(),
        }),
    }),
}));

describe("CategoryGrid", () => {

    test("renders without crashing", () => {
        const { toJSON } = render(<CategoryGrid />);
        expect(toJSON()).toBeTruthy();
    });

    test("renders correct number of categories (excluding standard)", () => {
        const { getAllByTestId } = render(<CategoryGrid />);

        const buttons = getAllByTestId("category-button");

        const expectedCount =
            Object.values(CATEGORIES).filter(
                c => c.key !== "standard"
            ).length;

        expect(buttons.length).toBe(expectedCount);
    });

    test("does not render standard category", () => {
        const { queryByText } = render(<CategoryGrid />);

        expect(queryByText("Collection")).toBeNull();
    });

});