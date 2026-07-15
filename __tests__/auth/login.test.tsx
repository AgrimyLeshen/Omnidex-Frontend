import { fireEvent, render, waitFor } from '@testing-library/react-native';


// ---------------- Mocks ----------------

const mockLogin = jest.fn();
const mockLoginWithRefreshToken = jest.fn();
const mockLoginWithGoogle = jest.fn();

jest.mock('@/components/themed-text', () => ({
    ThemedText: ({children}: any) => {
        const {Text} = require('react-native');

        return (
            <Text>
                {children}
            </Text>
        );
    },
}));

jest.mock('@/assets/icons/Google_icon.svg', () => {
    return () => null;
});

jest.mock('@/app/(auth)/authContext', () => ({
    useAuth: () => ({
        login: mockLogin,
        loginWithRefreshToken: mockLoginWithRefreshToken,
        loginWithGoogle: mockLoginWithGoogle,
    }),
}));


// ---------------- Import ----------------

import { Login } from '@/app/(auth)/login';

// ---------------- Props ----------------

const defaultProps = {
    toRegister: jest.fn(),
};

// ---------------- Tests ----------------

describe('Login', () => {

    beforeEach(() => {
        jest.clearAllMocks();

        mockLogin.mockResolvedValue(true);
        mockLoginWithRefreshToken.mockResolvedValue(true);
        mockLoginWithGoogle.mockResolvedValue(true);
    });

    // ---------------- Rendering ----------------

    test('rendert ohne Fehler', () => {
        const {toJSON} = render(
            <Login {...defaultProps}/>
        );

        expect(
            toJSON()
        ).toBeTruthy();
    });

    test('ruft refresh token beim Start auf', () => {
        render(
            <Login {...defaultProps}/>
        );

        expect(
            mockLoginWithRefreshToken
        ).toHaveBeenCalledTimes(1);
    });

    test('zeigt Login Texte und Inputs', () => {
        const {getByPlaceholderText} = render(
            <Login {...defaultProps}/>
        );

        expect(
            getByPlaceholderText('Email eingeben ...')
        ).toBeTruthy();

        expect(
            getByPlaceholderText('Passwort eingeben ...')
        ).toBeTruthy();
    });

    // ---------------- Google Login ----------------

    test('führt Google Login aus', async () => {
        const {getByTestId} = render(
            <Login {...defaultProps}/>
        );

        fireEvent.press(getByTestId('google-login-button'));

        await waitFor(() => {
            expect(
                mockLoginWithGoogle
            ).toHaveBeenCalledTimes(1);
        });
    });

    // ---------------- Validation ----------------

    test('zeigt Fehler wenn Email leer ist', async () => {
        const {getByText, getByTestId} = render(
            <Login {...defaultProps}/>
        );

        fireEvent.press(getByTestId('login-button'));

        await waitFor(() => {
            expect(
                getByText('Bitte Email eingeben')
            ).toBeTruthy();
        });
    });

    test('zeigt Fehler wenn Passwort leer ist', async () => {
        const {getByPlaceholderText, getByText, getByTestId} = render(
            <Login {...defaultProps}/>
        );

        fireEvent.changeText(getByPlaceholderText('Email eingeben ...'), 'test@test.de');

        fireEvent.press(getByTestId('login-button'));

        await waitFor(() => {
            expect(
                getByText('Bitte Passwort eingeben')
            ).toBeTruthy();
        });
    });

    test('zeigt beide Fehler bei leeren Feldern', async () => {
        const {getByText, getByTestId} = render(
            <Login {...defaultProps}/>
        );

        fireEvent.press(getByTestId('login-button'));

        await waitFor(() => {
            expect(
                getByText('Bitte Email eingeben')
            ).toBeTruthy();

            expect(
                getByText('Bitte Passwort eingeben')
            ).toBeTruthy();
        });
    });

    // ---------------- Login Funktion ----------------


    test('ruft login mit Email und Passwort auf', async () => {

        const {getByPlaceholderText, getByText, getByTestId} = render(
            <Login {...defaultProps}/>
        );

        fireEvent.changeText(
            getByPlaceholderText('Email eingeben ...'),
            'test@test.de'
        );

        fireEvent.changeText(
            getByPlaceholderText('Passwort eingeben ...'),
            '123456'
        );

        fireEvent.press(
            getByTestId('login-button')
        );

        await waitFor(() => {
            expect(
                mockLogin
            ).toHaveBeenCalledWith(
                'test@test.de',
                '123456'
            );
        });
    });

    test('zeigt Fehler bei falschem Login', async () => {
        mockLogin.mockResolvedValue(false);

        const {getByPlaceholderText, getAllByText, getByTestId} = render(
            <Login {...defaultProps}/>
        );

        fireEvent.changeText(
            getByPlaceholderText('Email eingeben ...'),
            'wrong@test.de'
        );

        fireEvent.changeText(
            getByPlaceholderText('Passwort eingeben ...'),
            'wrong'
        );

        fireEvent.press(
            getByTestId('login-button')
        );

        await waitFor(() => {
            expect(
                getAllByText(
                    'Email oder Passwort ungültig.'
                )
            ).toHaveLength(2);
        });
    });

    test('beendet Login ohne Fehler bei erfolgreichem Login', async () => {
        mockLogin.mockResolvedValue(true);

        const {queryByText, getByPlaceholderText, getByTestId} = render(
            <Login {...defaultProps}/>
        );

        fireEvent.changeText(
            getByPlaceholderText('Email eingeben ...'),
            'test@test.de'
        );

        fireEvent.changeText(
            getByPlaceholderText('Passwort eingeben ...'),
            'password'
        );

        fireEvent.press(getByTestId('login-button'));

        await waitFor(() => {
            expect(
                queryByText(
                    'Email oder Passwort ungültig.'
                )
            ).toBeNull();
        });
    });

    // ---------------- Navigation ----------------


    test('ruft toRegister auf', () => {
        const toRegister = jest.fn();

        const {getByTestId} = render(
            <Login
                toRegister={toRegister}
            />
        );

        fireEvent.press(getByTestId('register-button'));

        expect(
            toRegister
        ).toHaveBeenCalledTimes(1);
    });
});