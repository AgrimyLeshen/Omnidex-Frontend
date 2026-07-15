import HomeScreen from '@/app/(tabs)/home';
import { render } from '@testing-library/react-native';
import React from 'react';

// ---------------------------------------------------------------------------
// Mocks: Layout / Navigation Basics
// ---------------------------------------------------------------------------
jest.mock('expo-linear-gradient', () => {
    const { View } = require('react-native');
    return {
        LinearGradient: ({ children, ...props }: any) => <View {...props}>{children}</View>,
    };
});

jest.mock('react-native-safe-area-context', () => {
    const { View } = require('react-native');
    return {
        SafeAreaView: ({ children, ...props }: any) => <View {...props}>{children}</View>,
    };
});

// ---------------------------------------------------------------------------
// Mocks: Kind-Komponenten
// ---------------------------------------------------------------------------
jest.mock('@/components/homepage/homepage', () => ({
    Homepage: () => {
        const { View } = require('react-native');
        return <View testID="homepage" />;
    },
}));

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('HomeScreen', () => {

    test('rendert ohne Fehler', () => {
        const { toJSON } = render(<HomeScreen />);
        expect(toJSON()).toBeTruthy();
    });

    test('rendert die Homepage-Komponente', () => {
        const { getByTestId } = render(<HomeScreen />);
        expect(getByTestId('homepage')).toBeTruthy();
    });

});