import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Image } from 'react-native';


// ---------------- Mocks ----------------

const mockRequestPermission = jest.fn();

const mockUseCameraPermissions = jest.fn(() => [
    {
        granted: true,
    },
    mockRequestPermission,
]);

jest.spyOn(Image, 'getSize')
    .mockImplementation((uri, success, failure) => {
        success(100, 100);
    });

jest.mock('expo-camera', () => {
    const React = require('react');

    return {
        CameraView: React.forwardRef(() => {
            return null;
        }),

        useCameraPermissions: () => mockUseCameraPermissions(),
    };
});


jest.mock('@/components/homepage/camera/cameraRedo', () => ({
    CameraRedo: (props:any) => {

        const { View, Button } = require('react-native');

        return (
            <View testID="camera-redo">

                <Button
                    testID="retake-picture-button"
                    title="Retake"
                    onPress={props.onRetake}
                />

                <Button
                    testID="confirm-picture-button"
                    title="Confirm"
                    onPress={props.onConfirm}
                />

            </View>
        );
    },
}));

const mockTakePictureAsync = jest.fn(() =>
    Promise.resolve({
        uri: 'test-photo.jpg'
    })
);

jest.mock('@/components/homepage/camera/camera', () => ({
    Camera: (props: any) => {

        const { View, Button } = require('react-native');


        if (props.cameraRef) {
            props.cameraRef.current = {
                takePictureAsync: mockTakePictureAsync,
            };
        }


        return (
            <View testID="camera">

                <Button
                    testID="take-picture-button"
                    title="Take Picture"
                    onPress={props.onTakePicture}
                />

                <Button
                    testID="exit-camera-button"
                    title="Exit"
                    onPress={props.onReturn}
                />

                <Button
                    testID="switch-camera-button"
                    title="Switch"
                    onPress={props.onSwitchCamera}
                />

            </View>
        );
    },
}));


const mockManipulateAsync = jest.fn();

jest.mock('expo-image-manipulator', () => ({
    __esModule: true,
    manipulateAsync: (...args:any[]) => mockManipulateAsync(...args),
    SaveFormat: {
        JPEG: 'jpeg',
    },
}));


const mockLoginWithRefreshToken = jest.fn();

jest.mock('@/app/(auth)/authContext', () => ({
    useAuth: () => ({
        accessToken: 'test-token',
        loginWithRefreshToken: mockLoginWithRefreshToken,
    }),
}));

const mockFetch = jest.fn();

globalThis.fetch = mockFetch;

// ---------------- Props ----------------

const defaultProps = {
    onReturn: jest.fn(),
    setCardData: jest.fn(),
};

const setPermission = (granted:boolean) => {
    mockUseCameraPermissions.mockReturnValue([
        {
            granted,
        },
        mockRequestPermission,
    ]);
};

// ---------------- CompImports ----------------

import { CameraComp } from "@/components/homepage/camera/cameraComp";


// ---------------- Tests ----------------


describe('CameraComp', () => {

    beforeEach(() => {
        jest.clearAllMocks();

        mockManipulateAsync.mockResolvedValue({
            base64: 'test-base64',
        });

        mockTakePictureAsync.mockResolvedValue({
            uri: 'test-photo.jpg'
        });

        mockFetch.mockResolvedValue({
            ok: true,
            json: async () => ({
                id:1,
                label:'Test Tier',
                category:'Tiere',
                card_summary:'Beschreibung',
                image_reference:'image.jpg'
            }),
        });

        setPermission(true);
    });

    // ---------------- Rendering ----------------


    test('rendert ohne Fehler', () => {

        const { toJSON } = render(
            <CameraComp {...defaultProps}/>
        );

        expect(toJSON()).toBeTruthy();
    });


    test('zeigt Kamera wenn Permission vorhanden ist', () => {

        const { getByTestId } = render(
            <CameraComp {...defaultProps}/>
        );

        expect(
            getByTestId('camera')
        ).toBeTruthy();

    });


    test('zeigt keinen Permission Button bei erteilter Berechtigung', () => {

        const { queryByTestId } = render(
            <CameraComp {...defaultProps}/>
        );

        expect(
            queryByTestId('camera-permission-button')
        ).toBeNull();

    });

    test('fragt Kamera Permission an beim Klick', () => {

        setPermission(false);

        const { getByTestId } = render(
            <CameraComp {...defaultProps}/>
        );

        fireEvent.press(
            getByTestId('camera-permission-button')
        );

        expect(
            mockRequestPermission
        ).toHaveBeenCalledTimes(1);
    });

    test('zeigt Loading Overlay während Bildverarbeitung', async () => {
        mockManipulateAsync.mockImplementation(
            () => new Promise(() => {})
        );

        const { 
            getByTestId 
        } = render(
            <CameraComp {...defaultProps}/>
        );

        fireEvent.press(
            getByTestId('take-picture-button')
        );

        await waitFor(() => {
            expect(
                getByTestId('camera-redo')
            ).toBeTruthy();
        });

        fireEvent.press(
            getByTestId('confirm-picture-button')
        );

        await waitFor(() => {
            expect(
                getByTestId('loading-overlay')
            ).toBeTruthy();
        });
    });

    test('rendert nichts wenn Permission noch geladen wird', () => {

        mockUseCameraPermissions.mockReturnValue([
            null as any,
            mockRequestPermission
        ]);

        const { toJSON } = render(
            <CameraComp {...defaultProps}/>
        );

        expect(
            toJSON()
        ).toBeNull();
    });

    // ---------------- Funktion ----------------

    test('zeigt Permission Button wenn Kamera nicht erlaubt ist', () => {

        setPermission(false);

        const { getByTestId } = render(
            <CameraComp {...defaultProps}/>
        );

        expect(getByTestId('camera-permission-button')).toBeTruthy();
    });

    test('wechselt nach Fotoaufnahme zu CameraRedo', async () => {

        const { getByTestId, queryByTestId } = render(
            <CameraComp {...defaultProps}/>
        );

        expect(getByTestId('camera')).toBeTruthy();

        fireEvent.press(getByTestId('take-picture-button'));

        await waitFor(() => {
            expect(
                getByTestId('camera-redo')
            ).toBeTruthy();
        });

        expect(queryByTestId('camera')).toBeNull();
    });

    test('verlässt Kamera über onReturn', () => {

        const onReturn = jest.fn();

        const { getByTestId } = render(
            <CameraComp
                onReturn={onReturn}
                setCardData={jest.fn()}
            />
        );

        fireEvent.press(getByTestId('exit-camera-button'));

        expect(onReturn).toHaveBeenCalledWith(false);
    });

    test('geht nach Retake zurück zur Kamera', async () => {
        const { getByTestId } = render(
            <CameraComp {...defaultProps}/>
        );

        fireEvent.press(getByTestId('take-picture-button'));

        await waitFor(() => {expect(getByTestId('camera-redo')).toBeTruthy();});

        fireEvent.press(getByTestId('retake-picture-button'));

        expect(getByTestId('camera')).toBeTruthy();
    });

    test('bestätigt Bild und erstellt Karte', async () => {

        const setCardData = jest.fn();
        const onReturn = jest.fn();

        mockFetch.mockResolvedValue({
            ok:true,
            json: async () => ({
                id:1,
                label:'Test Tier',
                category:'Tiere',
                card_summary:'Beschreibung',
                image_reference:'image.jpg'
            }),
        });

        const {getByTestId} = render(
            <CameraComp
                onReturn={onReturn}
                setCardData={setCardData}
            />
        );

        fireEvent.press(getByTestId('take-picture-button'));

        await waitFor(() => {
            expect(
                getByTestId('camera-redo')
            ).toBeTruthy();
        });

        fireEvent.press(getByTestId('confirm-picture-button'));

        await waitFor(() => {

            expect(mockManipulateAsync).toHaveBeenCalled();

            expect(mockFetch).toHaveBeenCalledWith(
                expect.stringContaining('/v1/scans'),
                expect.objectContaining({
                    method:'POST'
                })
            );

            expect(setCardData).toHaveBeenCalledWith(
                expect.objectContaining({
                    id:1,
                    name:'Test Tier',
                    category:'tiere'
                }));

            expect(onReturn).toHaveBeenCalledWith(true);

        });

    });

    test('refresh token bei fehlgeschlagenem Scan', async () => {
        mockFetch.mockResolvedValue({
            ok:false,
            status:500,
            json: async () => ({})
        });

        const {getByTestId} = render(
            <CameraComp {...defaultProps}/>
        );

        fireEvent.press(getByTestId('take-picture-button'));

        await waitFor(() => {expect(getByTestId('camera-redo')).toBeTruthy();});

        fireEvent.press(getByTestId('confirm-picture-button'));

        await waitFor(() => {expect(mockLoginWithRefreshToken).toHaveBeenCalled();});
    });

    test('behandelt Fetch Fehler', async () => {
        mockFetch.mockRejectedValue(
            new Error('Network error')
        );

        const {getByTestId} = render(
            <CameraComp {...defaultProps}/>
        );

        fireEvent.press(getByTestId('take-picture-button'));

        await waitFor(() => {expect(getByTestId('camera-redo')).toBeTruthy();});

        fireEvent.press(getByTestId('confirm-picture-button'));

        await waitFor(() => {expect(mockFetch).toHaveBeenCalled();
        });
    });

    test('wechselt Kamera', () => {

        const {getByTestId} = render(
            <CameraComp {...defaultProps}/>
        );

        fireEvent.press(getByTestId('switch-camera-button'));

        expect(getByTestId('camera')).toBeTruthy();
    });

});