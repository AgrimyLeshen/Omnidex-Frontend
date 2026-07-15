import { CameraRedo } from '@/components/homepage/camera/cameraRedo';
import { fireEvent, render } from '@testing-library/react-native';

// Icons mocken
jest.mock('@expo/vector-icons', () => ({
    Ionicons: 'Ionicons',
}));

// ThemedText mocken, damit nur Text gerendert wird
jest.mock('@/components/themed-text', () => ({
    ThemedText: ({ children }: any) => children,
}));

const defaultProps = {
    photoUri: 'file://test-image.jpg',
    onRetake: jest.fn(),
    onConfirm: jest.fn(),
    onReturn: jest.fn(),
};

describe('CameraRedo', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    // ---------------- Rendering ----------------

    test('rendert ohne Fehler', () => {
        const { toJSON } = render(<CameraRedo {...defaultProps} />);
        expect(toJSON()).toBeTruthy();
    });

    test('rendert das Bild', () => {
        const { UNSAFE_getByType } = render(<CameraRedo {...defaultProps} />);

        const Image = require('react-native').Image;

        expect(UNSAFE_getByType(Image)).toBeTruthy();
    });

    // ---------------- Buttons ----------------

    test('ruft onReturn auf', () => {
        const onReturn = jest.fn();

        const { getByTestId } = render(
            <CameraRedo {...defaultProps} onReturn={onReturn} />
        );

        fireEvent.press(getByTestId('return-button'));

        expect(onReturn).toHaveBeenCalledTimes(1);
    });

    test('ruft onRetake auf', () => {
        const onRetake = jest.fn();

        const { getByTestId } = render(
            <CameraRedo {...defaultProps} onRetake={onRetake} />
        );

        fireEvent.press(getByTestId('retake-button'));

        expect(onRetake).toHaveBeenCalledTimes(1);
    });

    test('ruft onConfirm auf', () => {
        const onConfirm = jest.fn();

        const { getByTestId } = render(
            <CameraRedo {...defaultProps} onConfirm={onConfirm} />
        );

        fireEvent.press(getByTestId('confirm-button'));

        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    // ---------------- Negative Tests ----------------

    test('onConfirm wird nicht aufgerufen wenn Wiederholen gedrückt wird', () => {
        const onConfirm = jest.fn();

        const { getByTestId } = render(
            <CameraRedo {...defaultProps} onConfirm={onConfirm} />
        );

        fireEvent.press(getByTestId('retake-button'));

        expect(onConfirm).not.toHaveBeenCalled();
    });

    test('onRetake wird nicht aufgerufen wenn Confirm gedrückt wird', () => {
        const onRetake = jest.fn();

        const { getByTestId } = render(
            <CameraRedo {...defaultProps} onRetake={onRetake} />
        );

        fireEvent.press(getByTestId('confirm-button'));

        expect(onRetake).not.toHaveBeenCalled();
    });

    test('onReturn wird nicht aufgerufen wenn Confirm gedrückt wird', () => {
        const onReturn = jest.fn();

        const { getByTestId } = render(
            <CameraRedo {...defaultProps} onReturn={onReturn} />
        );

        fireEvent.press(getByTestId('confirm-button'));

        expect(onReturn).not.toHaveBeenCalled();
    });

});