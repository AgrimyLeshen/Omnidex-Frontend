import { CameraCardPrev } from '@/components/homepage/camera/cameraCardPrev';
import { CardType } from '@/lib/types/card';
import { fireEvent, render } from '@testing-library/react-native';

// Card hat eigene Logik/Styles die uns hier nicht interessieren
jest.mock('@/components/card', () => ({
    Card: () => null,
}));

jest.mock('@expo/vector-icons', () => ({
    Ionicons: 'Ionicons',
}));

// Beispiel-Karte die wir in mehreren Tests brauchen
const mockCard: CardType = {
    id: 1,
    name: 'Mint',
    number: '001',
    category: 'tiere',
    description: 'Testbeschreibung',
    img: 'mint',
};

// Standard-Props für jeden Test
const defaultProps = {
    toCollection: jest.fn(),
    onReturn: jest.fn(),
    cardType: mockCard,
};

describe('CameraCardPrev', () => {

    // Zähler zurücksetzen damit sich Tests nicht gegenseitig beeinflussen
    beforeEach(() => {
        jest.clearAllMocks();
    });

    // --- Rendering ---

    test('rendert ohne Fehler wenn cardType gesetzt ist', () => {
        const { toJSON } = render(<CameraCardPrev {...defaultProps} />);
        expect(toJSON()).toBeTruthy();
    });

    test('rendert nichts wenn cardType null ist', () => {
        const { toJSON } = render(
            <CameraCardPrev {...defaultProps} cardType={null} />
        );
        // Komponente gibt früh undefined zurück — toJSON() ist null
        expect(toJSON()).toBeNull();
    });

    test('zeigt "Zur Collection" Button', () => {
        const { getByText } = render(<CameraCardPrev {...defaultProps} />);
        expect(getByText('Zur Collection')).toBeTruthy();
    });

    // --- Button-Klicks ---

    test('ruft toCollection auf wenn Button gedrückt wird', () => {
        const toCollection = jest.fn();

        const { getByTestId } = render(
            <CameraCardPrev {...defaultProps} toCollection={toCollection} />
        );

        fireEvent.press(getByTestId('to-collection-button'));

        expect(toCollection).toHaveBeenCalledTimes(1);
    });


    test('ruft onReturn auf wenn close gedrückt wird', () => {
        const onReturn = jest.fn();

        const { getByTestId } = render(
            <CameraCardPrev {...defaultProps} onReturn={onReturn} />
        );

        fireEvent.press(getByTestId('return-button'));

        expect(onReturn).toHaveBeenCalledTimes(1);
    });

    test('ruft toCollection nicht auf wenn close gedrückt wird', () => {
        const toCollection = jest.fn();

        const { getByTestId } = render(
            <CameraCardPrev {...defaultProps} toCollection={toCollection} />
        );

        fireEvent.press(getByTestId('return-button'));

        expect(toCollection).not.toHaveBeenCalled();
    });
    
    // --- Card-Weitergabe ---

    test('übergibt cardType korrekt an Card', () => {
        const { Card } = require('@/components/card');
        const { UNSAFE_getAllByType } = render(<CameraCardPrev {...defaultProps} />);

        // Card wird gerendert (nicht null geblieben)
        expect(UNSAFE_getAllByType(Card)).toHaveLength(1);
    });

});