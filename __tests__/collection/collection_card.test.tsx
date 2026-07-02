import { Card } from "@/components/card";
import { fireEvent, render } from "@testing-library/react-native";
import React from "react";

jest.mock("expo-image", () => {
    const React = require("react");
    return {
        Image: (props: any) => React.createElement("Image", props),
    };
});

jest.mock("expo-linear-gradient", () => {
    const React = require("react");
    return {
        LinearGradient: (props: any) => React.createElement("View", props),
    };
});

jest.mock("@/assets/icons/Leaf.svg", () => () => null);

const baseProps = {
    id: 1,
    name: "Test Card",
    img: "@/assets/images/plant.jpg",
    description: "Test Description",
    category: "pflanzen" as const,
    number: "42",
    onPress: jest.fn(),
    isEditMode: false,
};

describe("Card", () => {

    test("renders without crashing", () => {
        const { toJSON } = render(<Card {...baseProps} />);
        expect(toJSON()).toBeTruthy();
    });

    test("renders card name", () => {
        const { getByText } = render(<Card {...baseProps} />);
        expect(getByText("Test Card")).toBeTruthy();
    });

    test("renders card number", () => {
        const { getByText } = render(<Card {...baseProps} />);
        expect(getByText("42")).toBeTruthy();
    });

    test("calls onPress when card is pressed", () => {
        const { getByTestId } = render(<Card {...baseProps} />);

        fireEvent.press(getByTestId("card-pressable"));

        expect(baseProps.onPress).toHaveBeenCalled();
    });

    test("shows category selector in edit mode", () => {
        const { getByText } = render(
            <Card {...baseProps} isEditMode={true} />
        );

        expect(getByText("Pflanzen")).toBeTruthy();
        expect(getByText("Tiere")).toBeTruthy();
    });

});