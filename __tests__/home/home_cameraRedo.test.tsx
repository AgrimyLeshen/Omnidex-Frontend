import { CameraRedo } from "@/components/homepage/camera/cameraRedo";
import { fireEvent, render } from "@testing-library/react-native";

jest.mock("@expo/vector-icons", () => ({
    Ionicons: "Ionicons",
}));


const defaultProps = {
    photoUri: "file://test-photo.jpg",
    onRetake: jest.fn(),
    onConfirm: jest.fn(),
    onReturn: jest.fn(),
};

describe("CameraRedo", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("rendert ohne Fehler", () => {
        const { toJSON } = render(<CameraRedo {...defaultProps} />);
        expect(toJSON()).toBeTruthy();
    });

    test("zeigt das Bild mit der übergebenen URI", () => {
        const { getByRole } = render(<CameraRedo {...defaultProps} />);

        const image = getByRole("img");
        expect(image.props.source).toEqual({ uri: "file://test-photo.jpg" });
    });

    test("ruft onReturn auf wenn close gedrückt wird", () => {
        const onReturn = jest.fn();
        const { getAllByRole } = render(
            <CameraRedo {...defaultProps} onReturn={onReturn} />
        );

        // Es gibt 3 Buttons — close ist der erste
        const buttons = getAllByRole("button");
        fireEvent.press(buttons[0]);

        expect(onReturn).toHaveBeenCalledTimes(1);
    });

    test("ruft onRetake auf wenn Wiederholen gedrückt wird", () => {
        const onRetake = jest.fn();
        const { getAllByRole } = render(
            <CameraRedo {...defaultProps} onRetake={onRetake} />
        );

        // Wiederholen ist der mittlere Button — Index 1
        const buttons = getAllByRole("button");
        fireEvent.press(buttons[1]);

        expect(onRetake).toHaveBeenCalledTimes(1);
    });

    test("ruft onConfirm auf wenn checkmark gedrückt wird", () => {
        const onConfirm = jest.fn();
        const { getAllByRole } = render(
            <CameraRedo {...defaultProps} onConfirm={onConfirm} />
        );

        // checkmark ist der letzte Button — Index 2
        const buttons = getAllByRole("button");
        fireEvent.press(buttons[2]);

        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    test("ruft nicht onRetake auf wenn onConfirm gedrückt wird", () => {
        const onRetake = jest.fn();
        const onConfirm = jest.fn();
        const { getAllByRole } = render(
            <CameraRedo {...defaultProps} onRetake={onRetake} onConfirm={onConfirm} />
        );

        const buttons = getAllByRole("button");
        fireEvent.press(buttons[2]);

        expect(onConfirm).toHaveBeenCalledTimes(1);
        expect(onRetake).not.toHaveBeenCalled();
    });
});