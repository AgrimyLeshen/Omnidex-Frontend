jest.mock('expo-image', () => {
    const React = require('react');
    return {
        Image: (props: any) => React.createElement('Image', props),
    };
});

jest.mock('lucide-react-native', () => ({
    CameraIcon: () => null,
}));

jest.mock('@react-navigation/native', () => ({
    useNavigation: jest.fn(),
    TabActions: {
        jumpTo: jest.fn((name: string) => ({ type: 'JUMP_TO', payload: { name } })),
    },
}));

jest.mock('expo-router', () => ({
    useRouter: () => ({ push: jest.fn(), back: jest.fn() }),
}));

jest.mock('./camera/cameraComp', () => ({
    CameraComp: jest.fn(() => null),
}));

jest.mock('./camera/cameraCardPrev', () => ({
    CameraCardPrev: jest.fn(() => null),
}));

import { CameraCardPrev } from '@/components/homepage/camera/cameraCardPrev';
import { CameraComp } from '@/components/homepage/camera/cameraComp';
import { Homepage } from '@/components/homepage/homepage'; // Pfad ggf. anpassen
import { TabActions, useNavigation } from '@react-navigation/native';
import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

const mockCameraComp = CameraComp as jest.Mock;
const mockCameraCardPrev = CameraCardPrev as jest.Mock;
const mockDispatch = jest.fn();

beforeEach(() => {
    mockCameraComp.mockClear();
    mockCameraCardPrev.mockClear();
    mockDispatch.mockClear();

    (useNavigation as jest.Mock).mockReturnValue({
        dispatch: mockDispatch,
    });
});

const sampleCardData = {
    id: 1,
    name: 'Pikachu',
    number: '001',
    category: 'electric',
    description: 'Ein gelbes Wesen',
    img: 'pikachu.png',
};

describe('Homepage', () => {
    test('renders without crashing', () => {
        expect(() => render(<Homepage />)).not.toThrow();
    });

    test('shows the start screen (logo + button) initially', () => {
        const { getByText } = render(<Homepage />);
        expect(getByText("Let's go!")).toBeTruthy();
        expect(mockCameraComp).not.toHaveBeenCalled();
        expect(mockCameraCardPrev).not.toHaveBeenCalled();
    });

    test('shows CameraComp when "Let\'s go!" is pressed', () => {
        const { getByText, queryByText } = render(<Homepage />);
        fireEvent.press(getByText("Let's go!"));

        expect(mockCameraComp).toHaveBeenCalled();
        expect(queryByText("Let's go!")).toBeNull();
    });

    test('returns to start screen when camera closes without preview', () => {
        const { getByText, queryByText } = render(<Homepage />);
        fireEvent.press(getByText("Let's go!"));

        expect(mockCameraComp).toHaveBeenCalled();
        const { onReturn } = mockCameraComp.mock.calls[0][0];

        onReturn(false);

        expect(queryByText("Let's go!")).toBeTruthy();
        expect(mockCameraCardPrev).not.toHaveBeenCalled();
    });

    test('shows CameraCardPrev when camera closes with preview and cardData is set', () => {
        const { getByText } = render(<Homepage />);
        fireEvent.press(getByText("Let's go!"));

        const { onReturn, setCardData } = mockCameraComp.mock.calls[0][0];

        setCardData(sampleCardData);
        onReturn(true);

        expect(mockCameraCardPrev).toHaveBeenCalled();
        const cardPrevProps = mockCameraCardPrev.mock.calls[0][0];
        expect(cardPrevProps.cardType).toEqual(sampleCardData);
    });

    test('does NOT show CameraCardPrev if preview is requested but cardData is still null', () => {
        const { getByText, queryByText } = render(<Homepage />);
        fireEvent.press(getByText("Let's go!"));

        const { onReturn } = mockCameraComp.mock.calls[0][0];
        onReturn(true); // withPreview = true, aber setCardData nie aufgerufen

        expect(mockCameraCardPrev).not.toHaveBeenCalled();
        // auch der Startbildschirm wird nicht angezeigt, weil showCamera=false, showPreview=true, cardData=null
        expect(queryByText("Let's go!")).toBeNull();
    });

    test('closePreview resets state and returns to the start screen', () => {
        const { getByText, queryByText } = render(<Homepage />);
        fireEvent.press(getByText("Let's go!"));

        const { onReturn, setCardData } = mockCameraComp.mock.calls[0][0];
        setCardData(sampleCardData);
        onReturn(true);

        expect(mockCameraCardPrev).toHaveBeenCalled();
        const { onReturn: closePreview } = mockCameraCardPrev.mock.calls[0][0];

        closePreview();

        expect(queryByText("Let's go!")).toBeTruthy();
        expect(mockDispatch).not.toHaveBeenCalled();
    });

    test('toCollection dispatches TabActions.jumpTo("Catalogue") and resets state', () => {
        const { getByText, queryByText } = render(<Homepage />);
        fireEvent.press(getByText("Let's go!"));

        const { onReturn, setCardData } = mockCameraComp.mock.calls[0][0];
        setCardData(sampleCardData);
        onReturn(true);

        const { toCollection } = mockCameraCardPrev.mock.calls[0][0];
        toCollection();

        expect(TabActions.jumpTo).toHaveBeenCalledWith('Catalogue');
        expect(mockDispatch).toHaveBeenCalledWith({
            type: 'JUMP_TO',
            payload: { name: 'Catalogue' },
        });
        expect(queryByText("Let's go!")).toBeTruthy();
    });

    test('renders the logo image on the start screen', () => {
        const { UNSAFE_getAllByType } = render(<Homepage />);
        const images = UNSAFE_getAllByType(require('expo-image').Image);
        expect(images.length).toBeGreaterThan(0);
    });
});