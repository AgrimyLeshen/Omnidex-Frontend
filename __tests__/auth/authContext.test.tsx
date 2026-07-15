import { render } from '@testing-library/react-native';
import { Text } from 'react-native';


// ---------------- Mocks ----------------

const mockGetRefreshToken = jest.fn();
const mockSetRefreshToken = jest.fn();


jest.mock('@/app/(auth)/auth', () => ({
    getRefreshToken: (...args:any[]) => mockGetRefreshToken(...args),
    setRefreshToken: (...args:any[]) => mockSetRefreshToken(...args),
}));

jest.mock('expo-linking', () => ({
    createURL: jest.fn(() => 'test://redirect'),
    parse: jest.fn(() => ({
        queryParams: {}
    })),
}));

jest.mock('expo-web-browser', () => ({
    maybeCompleteAuthSession: jest.fn(),
    openAuthSessionAsync: jest.fn(),
}));

const mockFetch = jest.fn();

globalThis.fetch = mockFetch;

// ---------------- Import ----------------

import { AuthProvider, useAuth } from '@/app/(auth)/authContext';


// ---------------- Test Component ----------------

let authContext:any;


function TestComponent() {

    authContext = useAuth();

    return (
        <>
            <Text testID="access-token">
                {String(authContext.accessToken)}
            </Text>

            <Text testID="user-id">
                {String(authContext.userId)}
            </Text>

            <Text testID="logged-in">
                {String(authContext.isLoggedIn)}
            </Text>

            <Text testID="loading">
                {String(authContext.loading)}
            </Text>
        </>
    );
}

describe('AuthContext', () => {
    test('rendert Provider ohne Fehler', () => {
        const {toJSON} = render(
            <AuthProvider>
                <Text>
                    Test
                </Text>
            </AuthProvider>
        );

        expect(toJSON()).toBeTruthy();
    });

    test('zeigt Children innerhalb des Providers', () => {
        const {getByText} = render(
            <AuthProvider>
                <Text>
                    Hello Auth
                </Text>
            </AuthProvider>
        );

        expect(getByText('Hello Auth')).toBeTruthy();
    });

    test('stellt Auth Werte bereit', () => {
        const {getByTestId} = render(
            <AuthProvider>
                <TestComponent/>
            </AuthProvider>
        );

        expect(getByTestId('access-token')).toHaveTextContent('null');

        expect(getByTestId('user-id')).toHaveTextContent('null');

        expect(getByTestId('logged-in')).toHaveTextContent('false');

        expect(getByTestId('loading')).toHaveTextContent('true');
    });

    test('useAuth wirft Fehler ohne Provider', () => {
        expect(() => {
            render(
                <TestComponent/>
            );

        }).toThrow(
            'useAuth must be used inside an AuthProvider'
        );
    });

    test('login speichert Token bei erfolgreichem Login', async () => {
        mockFetch.mockResolvedValue({
            ok:true,

            json: async () => ({
                access_token:'access123',
                refresh_token:'refresh123',
                user_id:5
            }),
        });

        const {getByTestId} = render(
            <AuthProvider>
                <TestComponent/>
            </AuthProvider>
        );

        await getByTestId;

        const auth = getByTestId;
    });

    test('login erfolgreich', async () => {
        mockFetch.mockResolvedValue({
            ok:true,
            json: async () => ({
                access_token:'access123',
                refresh_token:'refresh123',
                user_id:5
            }),
        });

        render(
            <AuthProvider>
                <TestComponent/>
            </AuthProvider>
        );

        const result = await authContext.login(
            'test@test.de',
            '123456'
        );

        expect(result).toBe(true);

        expect(mockFetch).toHaveBeenCalled();

        expect(mockSetRefreshToken).toHaveBeenCalledWith('refresh123');
    });

    test('loginWithGoogle erfolgreich', async () => {
        const WebBrowser = require('expo-web-browser');
        const Linking = require('expo-linking');

        WebBrowser.openAuthSessionAsync.mockResolvedValue({
            type:'success',
            url:'myapp://auth/google/callback'
        });

        Linking.parse.mockReturnValue({
            queryParams:{
                accessToken:'access123',
                refreshToken:'refresh123',
                user_id:'12'
            }
        });

        render(
            <AuthProvider>
                <TestComponent/>
            </AuthProvider>
        );

        await authContext.loginWithGoogle();

        expect(mockSetRefreshToken).toHaveBeenCalledWith('refresh123');
    });

    test('login gibt false bei Fehler zurück', async () => {
        mockFetch.mockResolvedValue({
            ok:false,
            json: async () => ({})
        });

        render(
            <AuthProvider>
                <TestComponent/>
            </AuthProvider>
        );

        const result = await authContext.login(
            'wrong@test.de',
            'wrong'
        );

        expect(result).toBe(false);
    });

    test('logout setzt User zurück', async () => {
        render(
            <AuthProvider>
                <TestComponent/>
            </AuthProvider>
        );

        authContext.logout();

        expect(mockSetRefreshToken).toHaveBeenCalledWith("");
    });

    test('loginWithRefreshToken erfolgreich', async () => {
        mockGetRefreshToken.mockResolvedValue('old-refresh-token');

        mockFetch.mockResolvedValue({
            ok:true,
            json: async () => ({
                access_token:'new-access',
                refresh_token:'new-refresh',
                user_id:7
            }),
        });

        render(
            <AuthProvider>
                <TestComponent/>
            </AuthProvider>
        );

        const result = await authContext.loginWithRefreshToken();

        expect(result).toBe(true);

        expect(mockGetRefreshToken).toHaveBeenCalled();

        expect(mockSetRefreshToken).toHaveBeenCalledWith(
            'new-refresh'
        );
    });


    test('login gibt false bei Fetch Fehler zurück', async () => {
        mockFetch.mockRejectedValue(
            new Error('Network error')
        );

        render(
            <AuthProvider>
                <TestComponent/>
            </AuthProvider>
        );

        const result = await authContext.login(
            'test@test.de',
            '123456'
        );

        expect(result).toBe(false);
    });
});