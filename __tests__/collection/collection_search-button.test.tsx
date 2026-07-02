import SearchButton from "@/components/collection/search-button";
import { fireEvent, render } from "@testing-library/react-native";

jest.mock("@/assets/icons/Search.svg", () => "SearchIcon");

describe("SearchButton", () => {

    test("renders without crashing", () => {
        const { toJSON } = render(
            <SearchButton onPress={jest.fn()} />
        );

        expect(toJSON()).toBeTruthy();
    });

    test("calls onPress when pressed", () => {
        const mockPress = jest.fn();

        const { getByTestId } = render(
            <SearchButton onPress={mockPress} />
        );

        fireEvent.press(getByTestId("search-button"));

        expect(mockPress).toHaveBeenCalledTimes(1);
    });

    test("renders search icon", () => {
        const { getByTestId } = render(
            <SearchButton onPress={jest.fn()} />
        );

        expect(getByTestId("search-button")).toBeTruthy();
    });
});