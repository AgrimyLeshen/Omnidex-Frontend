import CardGrid from "@/components/collection/card-grid";
import { fireEvent, render } from "@testing-library/react-native";
import React from "react";

const mockOnCardPress = jest.fn();

const mockCards = [
    {
        id: 1,
        name: "Card 1",
        img: "@/assets/images/plant.jpg",
        description: "desc",
        category: "pflanzen" as const,
        number: "1",
    },
    {
        id: 2,
        name: "Card 2",
        img: "@/assets/images/plant.jpg",
        description: "desc",
        category: "tiere" as const,
        number: "2",
    },
];

describe("CardGrid", () => {

    test("renders without crashing", () => {
        const { toJSON } = render(
            <CardGrid cards={mockCards} onCardPress={mockOnCardPress} />
        );

        expect(toJSON()).toBeTruthy();
    });

    test("renders correct number of cards", () => {
        const { getAllByTestId } = render(
            <CardGrid cards={mockCards} onCardPress={mockOnCardPress} />
        );

        const cards = getAllByTestId("card-pressable");

        expect(cards.length).toBe(2);
    });

    test("calls onCardPress when card is pressed", () => {
        const { getAllByTestId } = render(
            <CardGrid cards={mockCards} onCardPress={mockOnCardPress} />
        );

        const cards = getAllByTestId("card-pressable")

        fireEvent.press(cards[0]);

        expect(mockOnCardPress).toHaveBeenCalledWith(mockCards[0]);
    });

    test("passes size='grid' to all cards", () => {
        const { UNSAFE_getAllByType } = render(
            <CardGrid cards={mockCards} onCardPress={mockOnCardPress} />
        );

        const Card = require("@/components/card").Card;
        const cards = UNSAFE_getAllByType(Card);

        cards.forEach(card => {
            expect(card.props.size).toBe("grid");
        });
    });

    test("does not render full-size cards in grid", () => {
        const { UNSAFE_getAllByType } = render(
            <CardGrid cards={mockCards} onCardPress={mockOnCardPress} />
        );

        const Card = require("@/components/card").Card;
        const cards = UNSAFE_getAllByType(Card);

        const fullSizeCards = cards.filter(
            c => c.props.size === "full"
        );

        expect(fullSizeCards.length).toBe(0);
    });

});