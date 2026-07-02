import SearchBar from "@/components/collection/search-bar";
import { fireEvent, render } from "@testing-library/react-native";

jest.mock("@/assets/icons/Search.svg", () => "SearchIcon");

describe("SearchBar", () => {

    test("renders without crashing", () => {
        const { toJSON } = render(
            <SearchBar
                value=""
                onChangeText={jest.fn()}
                onClose={jest.fn()}
            />
        );

        expect(toJSON()).toBeTruthy();
    });

    test("updates text input on change", () => {
        const mockChange = jest.fn();

        const { getByPlaceholderText } = render(
            <SearchBar
                value=""
                onChangeText={mockChange}
                onClose={jest.fn()}
            />
        );

        fireEvent.changeText(getByPlaceholderText("search"), "hello");

        expect(mockChange).toHaveBeenCalledWith("hello");
    });

    test("renders input with correct value", () => {
        const { getByDisplayValue } = render(
            <SearchBar
                value="test value"
                onChangeText={jest.fn()}
                onClose={jest.fn()}
            />
        );

        expect(getByDisplayValue("test value")).toBeTruthy();
    });

    test("renders search icon", () => {
        const { UNSAFE_getByType } = render(
            <SearchBar
                value=""
                onChangeText={jest.fn()}
                onClose={jest.fn()}
            />
        );

        expect(
            UNSAFE_getByType(require("@/assets/icons/Search.svg"))
        ).toBeTruthy();
    });
});