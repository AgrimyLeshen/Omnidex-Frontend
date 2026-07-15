import { fireEvent, render } from '@testing-library/react-native';

// ---------------- Token Mocks ----------------

const mockSetItemAsync = jest.fn();
const mockGetItemAsync = jest.fn();
const mockDeleteItemAsync = jest.fn();


jest.mock('expo-secure-store', () => ({
    setItemAsync: (...args:any[]) => mockSetItemAsync(...args),
    getItemAsync: (...args:any[]) => mockGetItemAsync(...args),
    deleteItemAsync: (...args:any[]) => mockDeleteItemAsync(...args),
}));

// ---------------- Mocks ----------------

jest.mock('@/app/(auth)/login', () => ({
    Login: ({toRegister}: any) => {
        const {Text, TouchableOpacity} = require('react-native');

        return (
            <>
                <Text testID="login-component">
                    Login Component
                </Text>

                <TouchableOpacity
                    testID="to-register-button"
                    onPress={toRegister}
                >
                    <Text>
                        Register
                    </Text>
                </TouchableOpacity>
            </>
        );
    },
}));


jest.mock('@/app/(auth)/register', () => ({
    Register: ({toLogin}: any) => {
        const {Text, TouchableOpacity} = require('react-native');

        return (
            <>
                <Text testID="register-component">
                    Register Component
                </Text>

                <TouchableOpacity
                    testID="to-login-button"
                    onPress={toLogin}
                >
                    <Text>
                        Login
                    </Text>
                </TouchableOpacity>
            </>
        );
    },
}));


// ---------------- Import ----------------

import { Auth, getRefreshToken, removeRefreshToken, setRefreshToken } from '@/app/(auth)/auth';


// ---------------- Tests ----------------

describe('Auth', () => {

    test('rendert ohne Fehler', () => {
        const {toJSON} = render(
            <Auth/>
        );

        expect(
            toJSON()
        ).toBeTruthy();
    });



    test('zeigt Login standardmäßig', () => {
        const {getByTestId} = render(
            <Auth/>
        );

        expect(
            getByTestId('login-component')
        ).toBeTruthy();
    });

    test('wechselt von Login zu Register', () => {
        const {getByTestId} = render(
            <Auth/>
        );

        expect(
            getByTestId('login-component')
        ).toBeTruthy();

        fireEvent.press(
            getByTestId('to-register-button')
        );

        expect(
            getByTestId('register-component')
        ).toBeTruthy();
    });

    test('wechselt von Register zu Login', () => {
        const {getByTestId} = render(
            <Auth/>
        );

        fireEvent.press(
            getByTestId('to-register-button')
        );

        expect(
            getByTestId('register-component')
        ).toBeTruthy();

        fireEvent.press(
            getByTestId('to-login-button')
        );

        expect(
            getByTestId('login-component')
        ).toBeTruthy();
    });

    test('speichert Refresh Token', async () => {
        await setRefreshToken('test-token');

        expect(
            mockSetItemAsync
        ).toHaveBeenCalledWith(
            'refresh_token',
            'test-token'
        );
    });

    test('holt Refresh Token', async () => {
        mockGetItemAsync.mockResolvedValue(
            'test-token'
        );

        const token = await getRefreshToken();

        expect(mockGetItemAsync).toHaveBeenCalledWith(
            'refresh_token'
        );

        expect(token).toBe('test-token');
    });

    test('löscht Refresh Token', async () => {
        await removeRefreshToken();

        expect(mockDeleteItemAsync).toHaveBeenCalledWith(
            'refresh_token'
        );
    });
});