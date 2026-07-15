import { Camera } from '@/components/homepage/camera/camera';
import { fireEvent, render } from '@testing-library/react-native';
import { CameraView } from 'expo-camera';
import React from 'react';

jest.mock('@expo/vector-icons', () => ({
    Ionicons: 'Ionicons',
}));

jest.mock('expo-camera', () => {
    const React = require('react');
    const { View } = require('react-native');

    return {
        CameraView: React.forwardRef((props: any, ref) => (
            <View ref={ref} {...props} />
        )),
    };
});

const defaultProps = {
    cameraRef: React.createRef<CameraView>(),
    facing: 'back' as any,
    onReturn: jest.fn(),
    onTakePicture: jest.fn(),
    onSwitchCamera: jest.fn(),
};

describe('Camera', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    // ---------------- Rendering ----------------

    test('rendert ohne Fehler', () => {
        const { toJSON } = render(<Camera {...defaultProps} />);
        expect(toJSON()).toBeTruthy();
    });

    test('rendert CameraView', () => {
        const { getByTestId } = render(<Camera {...defaultProps} />);

        expect(getByTestId('camera-view')).toBeTruthy();
    });

    // ---------------- Buttons ----------------

    test('ruft onReturn auf', () => {
        const onReturn = jest.fn();

        const { getByTestId } = render(
            <Camera {...defaultProps} onReturn={onReturn} />
        );

        fireEvent.press(getByTestId('return-button'));

        expect(onReturn).toHaveBeenCalledTimes(1);
    });

    test('ruft onTakePicture auf', () => {
        const onTakePicture = jest.fn();

        const { getByTestId } = render(
            <Camera {...defaultProps} onTakePicture={onTakePicture} />
        );

        fireEvent.press(getByTestId('take-picture-button'));

        expect(onTakePicture).toHaveBeenCalledTimes(1);
    });

    test('ruft onSwitchCamera auf', () => {
        const onSwitchCamera = jest.fn();

        const { getByTestId } = render(
            <Camera {...defaultProps} onSwitchCamera={onSwitchCamera} />
        );

        fireEvent.press(getByTestId('switch-camera-button'));

        expect(onSwitchCamera).toHaveBeenCalledTimes(1);
    });

    // ---------------- Negative Tests ----------------

    test('onReturn wird nicht aufgerufen wenn Foto aufgenommen wird', () => {
        const onReturn = jest.fn();

        const { getByTestId } = render(
            <Camera {...defaultProps} onReturn={onReturn} />
        );

        fireEvent.press(getByTestId('take-picture-button'));

        expect(onReturn).not.toHaveBeenCalled();
    });

    test('onTakePicture wird nicht aufgerufen wenn Kamera gewechselt wird', () => {
        const onTakePicture = jest.fn();

        const { getByTestId } = render(
            <Camera {...defaultProps} onTakePicture={onTakePicture} />
        );

        fireEvent.press(getByTestId('switch-camera-button'));

        expect(onTakePicture).not.toHaveBeenCalled();
    });

    test('onSwitchCamera wird nicht aufgerufen wenn Return gedrückt wird', () => {
        const onSwitchCamera = jest.fn();

        const { getByTestId } = render(
            <Camera {...defaultProps} onSwitchCamera={onSwitchCamera} />
        );

        fireEvent.press(getByTestId('return-button'));

        expect(onSwitchCamera).not.toHaveBeenCalled();
    });

});