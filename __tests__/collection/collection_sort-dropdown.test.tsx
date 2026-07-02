import SortDropdown from "@/components/collection/sort-dropdown";
import { fireEvent, render } from "@testing-library/react-native";

describe("SortDropdown", () => {

    test("renders without crashing", () => {
        const { toJSON } = render(
            <SortDropdown value="newest" onChange={jest.fn()} />
        );

        expect(toJSON()).toBeTruthy();
    });

    test("opens dropdown when button is pressed", () => {
        const { getByTestId, getByText } = render(
            <SortDropdown value="newest" onChange={jest.fn()} />
        );

        fireEvent.press(getByTestId("sort-button"));

        expect(getByText("Alphabetisch")).toBeTruthy();
    });

    test("calls onChange with name-asc when Alphabetisch is selected", () => {
        const mockChange = jest.fn();

        const { getByTestId, getByText } = render(
            <SortDropdown value="newest" onChange={mockChange} />
        );

        fireEvent.press(getByTestId("sort-button"));
        fireEvent.press(getByText("Alphabetisch"));

        expect(mockChange).toHaveBeenCalledWith("name-asc");
    });

    test("calls onChange with newest when Neueste is selected", () => {
        const mockChange = jest.fn();

        const { getByTestId, getByText } = render(
            <SortDropdown value="name-asc" onChange={mockChange} />
        );

        fireEvent.press(getByTestId("sort-button"));
        fireEvent.press(getByText("Neueste"));

        expect(mockChange).toHaveBeenCalledWith("newest");
    });
});