import CategoryButton from "@/components/collection/category-button";
import { CATEGORIES } from "@/constants/categories";
import { fireEvent, render } from "@testing-library/react-native";
import { router } from "expo-router";

jest.mock("expo-router", () => ({
    router: {
        push: jest.fn(),
    },
}));

describe("CategoryButton", () => {

    test("renders CategoryButton without crashing", () => {
        const { toJSON } = render(
            <CategoryButton category="pflanzen" />
        );

        expect(toJSON()).toBeTruthy();
    });

    test("applies correct background color", () => {
        const { getByTestId } = render(
            <CategoryButton category="pflanzen" />
        );

        const container = getByTestId("category-button-container");
        const style = container.props.style;

        const styleObj = Array.isArray(style)
            ? style.find(s => s?.backgroundColor)
            : style;

        expect(styleObj.backgroundColor).toBe(
            CATEGORIES.pflanzen.colors.primary
        );
    });

    test("navigates to correct category when pressed", () => {
        const { getByTestId } = render(
            <CategoryButton category="pflanzen" />
        );

        fireEvent.press(getByTestId("category-button"));

        expect(router.push).toHaveBeenCalledWith({
            pathname: "/category/[category]",
            params: {
                category: "pflanzen",
            },
        });
    });
});