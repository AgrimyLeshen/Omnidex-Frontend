import { fireEvent, render, waitFor } from '@testing-library/react-native';

// ---------------- Mocks ----------------

const mockLogin = jest.fn();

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

jest.mock('@/app/(auth)/authContext', () => ({
    useAuth: () => ({
        login: mockLogin,
    }),
}));


// ---------------- Import ----------------

import { Register } from '@/app/(auth)/register';

// ---------------- Props ----------------

const defaultProps = {
    toLogin: jest.fn(),
};

// ---------------- Tests ----------------

describe('Register', () => {

    beforeEach(() => {
        jest.clearAllMocks();
        mockLogin.mockResolvedValue(true);
        globalThis.fetch = jest.fn();
    });

    // ---------------- Rendering ----------------

    test('rendert ohne Fehler', () => {
        const {toJSON} = render(
            <Register {...defaultProps}/>
        );

        expect(toJSON()).toBeTruthy();
    });

    test('zeigt Register Inputs', () => {
        const {getByPlaceholderText} = render(
            <Register {...defaultProps}/>
        );

        expect(
            getByPlaceholderText('Username')
        ).toBeTruthy();

        expect(
            getByPlaceholderText('Email')
        ).toBeTruthy();

        expect(
            getByPlaceholderText('Passwort')
        ).toBeTruthy();
    });

    // ---------------- Validation ----------------

    test('zeigt Fehler wenn Username leer ist', async () => {
        const {getByTestId, getByText} = render(
            <Register {...defaultProps}/>
        );

        fireEvent.press(
            getByTestId('register-button')
        );

        await waitFor(() => {
            expect(
                getByText(
                    'Bitte Username eingeben'
                )
            ).toBeTruthy();
        });
    });



    test('zeigt Fehler wenn Email leer ist', async () => {
        const {getByPlaceholderText, getByTestId, getByText} = render(
            <Register {...defaultProps}/>
        );

        fireEvent.changeText(
            getByPlaceholderText('Username'),
            'TestUser'
        );

        fireEvent.press(
            getByTestId('register-button')
        );

        await waitFor(() => {
            expect(
                getByText(
                    'Bitte Email eingeben'
                )
            ).toBeTruthy();
        });
    });

    test('zeigt alle Fehler bei leeren Feldern', async () => {
        const {getByTestId, getByText} = render(
            <Register {...defaultProps}/>
        );

        fireEvent.press(
            getByTestId('register-button')
        );

        await waitFor(() => {
            expect(
                getByText(
                    'Bitte Username eingeben'
                )
            ).toBeTruthy();

            expect(
                getByText(
                    'Bitte Email eingeben'
                )
            ).toBeTruthy();

            expect(
                getByText(
                    'Bitte Passwort eingeben'
                )
            ).toBeTruthy();
        });
    });

    // ---------------- Register Funktion ----------------

    test('sendet Registrierungsdaten an Backend', async () => {
        (globalThis.fetch as jest.Mock).mockResolvedValue({
            status: 201,
        });

        const {getByPlaceholderText, getByTestId} = render(
            <Register {...defaultProps}/>
        );

        fireEvent.changeText(
            getByPlaceholderText('Username'),
            'TestUser'
        );

        fireEvent.changeText(
            getByPlaceholderText('Email'),
            'test@test.de'
        );

        fireEvent.changeText(
            getByPlaceholderText('Passwort'),
            '123456'
        );

        fireEvent.press(
            getByTestId('register-button')
        );

        await waitFor(() => {
            expect(
                globalThis.fetch
            ).toHaveBeenCalledWith(
                expect.stringContaining('/v1/users'),
                expect.objectContaining({
                    method:'POST',
                })
            );
        });
    });



    test('loggt User nach erfolgreicher Registrierung ein', async () => {
        (globalThis.fetch as jest.Mock).mockResolvedValue({
            status:201,
        });

        const {getByPlaceholderText, getByTestId} = render(
            <Register {...defaultProps}/>
        );

        fireEvent.changeText(
            getByPlaceholderText('Username'),
            'TestUser'
        );

        fireEvent.changeText(
            getByPlaceholderText('Email'),
            'test@test.de'
        );

        fireEvent.changeText(
            getByPlaceholderText('Passwort'),
            '123456'
        );

        fireEvent.press(
            getByTestId('register-button')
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



    test('zeigt Fehler bei bereits vorhandener Email', async () => {
        (globalThis.fetch as jest.Mock).mockResolvedValue({
            status:400,
        });
        
        const {getByPlaceholderText, getByTestId, getByText} = render(
            <Register {...defaultProps}/>
        );

        fireEvent.changeText(
            getByPlaceholderText('Username'),
            'TestUser'
        );

        fireEvent.changeText(
            getByPlaceholderText('Email'),
            'test@test.de'
        );

        fireEvent.changeText(
            getByPlaceholderText('Passwort'),
            '123456'
        );

        fireEvent.press(getByTestId('register-button'));

        await waitFor(() => {
            expect(
                getByText(
                    'Email ist bereits vergeben. Oder keine valide Email'
                )
            ).toBeTruthy();
        });
    });

    // ---------------- Navigation ----------------

    test('ruft toLogin auf', () => {
        const toLogin = jest.fn();

        const {getByTestId} = render(
            <Register
                toLogin={toLogin}
            />
        );

        fireEvent.press(getByTestId('login-button'));

        expect(
            toLogin
        ).toHaveBeenCalledTimes(1);
    });
});