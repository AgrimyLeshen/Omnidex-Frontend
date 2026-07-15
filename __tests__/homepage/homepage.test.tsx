import { fireEvent, render } from "@testing-library/react-native";

// ---------------- Mocks ----------------

const mockCameraComp = jest.fn();

jest.mock('@/components/homepage/camera/cameraComp', () => ({
    CameraComp: (props: any) => {
        mockCameraComp(props);

        const { View, Button } = require('react-native');

        return (
            <View testID="camera-comp">

                <Button
                    testID="close-camera-button"
                    title="Close Camera"
                    onPress={() => props.onReturn()}
                />

                <Button
                    testID="create-preview-button"
                    title="Create Preview"
                    onPress={() => {
                        props.setCardData({
                            id: 1,
                            name: 'Test',
                            number: '001',
                            category: 'tiere',
                            description: 'Test',
                            img: 'test',
                        });

                        props.onReturn(true);
                    }}
                />

            </View>
        );
    },
}));

const mockCameraCardPrev = jest.fn();

jest.mock('@/components/homepage/camera/cameraCardPrev', () => ({
    CameraCardPrev: (props: any) => {
        mockCameraCardPrev(props);

        const { View, Button } = require('react-native');

        return (
            <View testID="camera-card-prev">

                <Button
                    testID="collection-button"
                    title="Collection"
                    onPress={props.toCollection}
                />

                <Button
                    testID="close-preview-button"
                    title="Close Preview"
                    onPress={props.onReturn}
                />

            </View>
        );
    },
}));

jest.mock('expo-image', () => ({
    Image: 'Image',
}));

const mockDispatch = jest.fn();

jest.mock('@react-navigation/native', () => ({
    ...jest.requireActual('@react-navigation/native'),

    useNavigation: () => ({
        dispatch: mockDispatch,
    }),

    TabActions: {
        jumpTo: jest.fn(() => 'jump-action'),
    },
}));

import { Homepage } from "@/components/homepage/homepage";

// ---------------- Tests ----------------

describe('Homepage', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });


    // ---------------- Rendering ----------------

    test('rendert ohne Fehler', () => {
        const { toJSON } = render(<Homepage />);

        expect(toJSON()).toBeTruthy();
    });


    test('zeigt den Startbutton', () => {
        const { getByText } = render(<Homepage />);

        expect(getByText("Let's go!")).toBeTruthy();
    });


    test('zeigt kein Kamera-Element beim Start', () => {
        const { queryByTestId } = render(<Homepage />);

        expect(queryByTestId('camera-comp')).toBeNull();
        expect(queryByTestId('camera-card-prev')).toBeNull();
    });

    test('zeigt keine CameraCardPrev beim Start', () => {
        const { queryByTestId } = render(<Homepage />);

        expect(queryByTestId('camera-card-prev')).toBeNull();
    });

    // ---------------- Funktion ----------------

    test('CameraComp erhält die richtigen Props', () => {
        const { getByTestId } = render(<Homepage />);

        fireEvent.press(getByTestId('start-camera-button'));

        expect(mockCameraComp).toHaveBeenCalledTimes(1);

        const props = mockCameraComp.mock.calls[0][0];

        expect(props.onReturn).toBeDefined();
        expect(typeof props.onReturn).toBe('function');

        expect(props.setCardData).toBeDefined();
        expect(typeof props.setCardData).toBe('function');
    });

    test('schließt Camera ohne Preview', () => {
        const { getByTestId, queryByTestId } = render(<Homepage />);

        fireEvent.press(getByTestId('start-camera-button'));

        expect(getByTestId('camera-comp')).toBeTruthy();

        fireEvent.press(getByTestId('close-camera-button'));

        expect(queryByTestId('camera-comp')).toBeNull();
        expect(queryByTestId('camera-card-prev')).toBeNull();
    });

    test('schließt Preview über CameraCardPrev', () => {
        const { getByTestId, queryByTestId } = render(<Homepage />);

        fireEvent.press(getByTestId('start-camera-button'));

        fireEvent.press(getByTestId('create-preview-button'));

        expect(getByTestId('camera-card-prev')).toBeTruthy();

        fireEvent.press(getByTestId('close-preview-button'));

        expect(queryByTestId('camera-card-prev')).toBeNull();
    });

    test('navigiert zur Catalogue Collection', () => {
        const { getByTestId } = render(<Homepage />);

        fireEvent.press(getByTestId('start-camera-button'));

        fireEvent.press(getByTestId('create-preview-button'));

        fireEvent.press(getByTestId('collection-button'));

        expect(mockDispatch).toHaveBeenCalledWith(
            'jump-action'
        );
    });

    test('öffnet CameraComp nach Klick auf Start', () => {
        const { getByTestId, queryByTestId } = render(<Homepage />);

        expect(queryByTestId('camera-comp')).toBeNull();

        fireEvent.press(getByTestId('start-camera-button'));

        expect(queryByTestId('camera-comp')).toBeTruthy();
    });

});