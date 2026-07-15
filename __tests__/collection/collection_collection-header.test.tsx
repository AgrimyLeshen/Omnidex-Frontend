import CollectionHeader from "@/components/collection/collection-header";
import { CATEGORIES } from "@/constants/categories";
import { render } from "@testing-library/react-native";
import React from "react";

const MockIcon = () => null;

describe("CollectionHeader", () => {

    const baseProps = {
        name: "Test Collection",
        totalCards: 12,
        icon: MockIcon,
        category: "pflanzen" as const,
    };

    test("renders CollectionHeader without crashing", () => {
        const { toJSON } = render(
            <CollectionHeader {...baseProps} />
        );

        expect(toJSON()).toBeTruthy();
    });

    test("renders collection name correctly", () => {
        const { getByText } = render(
            <CollectionHeader {...baseProps} />
        );

        expect(getByText("Test Collection")).toBeTruthy();
    });

    test("renders totalCards correctly", () => {
        const { getByText } = render(
            <CollectionHeader {...baseProps} />
        );

        expect(getByText("12")).toBeTruthy();
    });

    test("uses correct border color from category theme", () => {
        const { getByTestId } = render(
            <CollectionHeader {...baseProps} />
        );

        const box = getByTestId("name-box");
        const style = box.props.style;

        const styleObj = Array.isArray(style)
            ? style.find(s => s?.borderColor)
            : style;

        expect(styleObj.borderColor).toBe(
            CATEGORIES.pflanzen.colors.primary
        );
    });

});