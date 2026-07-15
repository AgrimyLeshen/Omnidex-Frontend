jest.mock('react-native-safe-area-context', () => {
    const React = require('react');
    return {
        SafeAreaView: ({ children }: any) => React.createElement('View', null, children),
    };
});

jest.mock('@/components/profile/friend-entry', () => {
    return jest.fn(() => null);
});

jest.mock('lucide-react-native', () => ({
    ArrowRight: () => null,
    X: () => {
        const React = require('react');
        const { Text } = require('react-native');
        return React.createElement(Text, null, '✕');
    },
}));

jest.mock('expo-image', () => {
    const React = require('react');
    const { Image } = require('react-native');
    return {
        Image: (props: any) => React.createElement(Image, props),
    };
});

jest.mock('@expo/vector-icons', () => {
    const React = require('react');
    const { Text } = require('react-native');
    return {
        Ionicons: (props: any) => React.createElement(Text, props, props.name),
    };
});

// useFocusEffect braucht Navigation-Context -> als plain useEffect mocken
jest.mock('expo-router', () => {
    const { useEffect } = require('react');
    return {
        useFocusEffect: (callback: () => void) => useEffect(callback, []),
    };
});

jest.mock('@/app/(auth)/authContext', () => ({
    useAuth: () => ({
        userId: 'user-1',
        accessToken: 'mock-token',
        loginWithRefreshToken: jest.fn(),
    }),
}));

// ... (alle bisherigen Mocks bleiben gleich: safe-area-context, friend-entry,
//      lucide-react-native, expo-image, @expo/vector-icons, expo-router, authContext)

import FriendEntry from '@/components/profile/friend-entry';
import FriendTab from '@/components/profile/friend-tab';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import React from 'react';

const mockFriendEntry = FriendEntry as jest.Mock;

let mockFriends: { id: string; name: string; profilePic: string }[] = [];
let consoleErrorSpy: jest.SpyInstance;

beforeEach(() => {
    mockFriendEntry.mockClear();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    mockFriends = [
        { id: '1', name: 'Anna', profilePic: 'FriendPic' },
        { id: '2', name: 'Ben', profilePic: 'FriendPic' },
        { id: '3', name: 'Clara', profilePic: 'FriendPic' },
        { id: '4', name: 'David', profilePic: 'FriendPic' },
        { id: '5', name: 'Eva', profilePic: 'FriendPic' },
    ];

    global.fetch = jest.fn((url: string, options?: any) => {
        const method = options?.method ?? 'GET';

        if (url.endsWith('/v1/users/user-1') && method === 'GET') {
            return Promise.resolve({
                ok: true,
                json: async () => ({ user: { friend_code: 'ABC123' } }),
            });
        }

        if (url.endsWith('/v1/friends') && method === 'GET') {
            return Promise.resolve({
                ok: true,
                json: async () => ({
                    friends: mockFriends.slice(0, 2).map((f) => ({ friendId: f.id, status: 'accepted' })),
                }),
            });
        }

        if (url.endsWith('/v1/friends/requests') && method === 'GET') {
            return Promise.resolve({
                ok: true,
                json: async () => ({
                    requests: mockFriends.slice(2).map((f) => ({ sender_id: f.id, status: 'pending' })),
                }),
            });
        }

        if (url.includes('/v1/users/') && method === 'GET') {
            const id = url.split('/').pop();
            const friend = mockFriends.find((f) => f.id === id);
            return Promise.resolve({
                ok: true,
                json: async () => ({
                    user: { name: friend?.name ?? 'Unknown', profile_picture_key: friend?.profilePic ?? 'FriendPic' },
                }),
            });
        }

        if (url.match(/\/v1\/friends\/requests\/\d+$/) && method === 'PATCH') {
            return Promise.resolve({
                ok: true,
                json: async () => ({ success: true }),
            });
        }

        if (url.match(/\/v1\/friends\/\d+$/) && method === 'DELETE') {
            return Promise.resolve({
                ok: true,
                json: async () => ({ success: true }),
            });
        }

        if (url.match(/\/v1\/friends\/requests\/.+$/) && method === 'POST') {
            return Promise.resolve({
                ok: true,
                json: async () => ({ success: true }),
            });
        }

        return Promise.resolve({
            ok: false,
            status: 404,
            statusText: 'Not Found',
            json: async () => ({}),
        });
    }) as jest.Mock;
});

afterEach(() => {
    jest.restoreAllMocks();
});

// Hilfsfunktion: wartet bis Friends geladen und öffnet das Modal
async function openModal(utils: ReturnType<typeof render>) {
    const { getByText, queryByText } = utils;
    await waitFor(() => expect(queryByText('Anna')).toBeTruthy());
    fireEvent.press(getByText(/Mehr/));
    await waitFor(() => expect(mockFriendEntry.mock.calls.length).toBeGreaterThan(0));
}

describe('FriendTab - bisherige Basis-Tests', () => {
    test('renders without crashing', () => {
        expect(() => render(<FriendTab />)).not.toThrow();
    });

    test('renders section title "Freunde"', () => {
        const { getAllByText } = render(<FriendTab />);
        expect(getAllByText('Freunde').length).toBeGreaterThan(0);
    });

    test('renders exactly 4 avatars in preview', async () => {
        const utils = render(<FriendTab />);
        await waitFor(() => expect(utils.queryByText('Anna')).toBeTruthy());
        const images = utils.UNSAFE_getAllByType(require('react-native').Image);
        expect(images).toHaveLength(4);
    });
});

describe('FriendTab - fetchFriendCode', () => {
    test('displays the fetched friend code in the modal header', async () => {
        const utils = render(<FriendTab />);
        await openModal(utils);
        expect(utils.getByText(/Friend Code: ABC123/)).toBeTruthy();
    });

    test('handles error when fetching friend code fails', async () => {
        (global.fetch as jest.Mock).mockImplementationOnce(() =>
            Promise.resolve({ ok: false, status: 500, statusText: 'Server Error', json: async () => ({}) })
        );
        render(<FriendTab />);
        await waitFor(() => expect(consoleErrorSpy).toHaveBeenCalled());
    });
});

describe('FriendTab - Refresh Button', () => {
    test('pressing refresh icon re-triggers loadFriends', async () => {
        const utils = render(<FriendTab />);
        await openModal(utils);

        const fetchCallsBefore = (global.fetch as jest.Mock).mock.calls.length;
        fireEvent.press(utils.getByText('refresh'));

        await waitFor(() => {
            expect((global.fetch as jest.Mock).mock.calls.length).toBeGreaterThan(fetchCallsBefore);
        });
    });
});

describe('FriendTab - handleAcceptFriend', () => {
    test('calls PATCH endpoint and updates status to accepted', async () => {
        const utils = render(<FriendTab />);
        await openModal(utils);

        const pendingCall = mockFriendEntry.mock.calls.find((c) => c[0].status === 'pending');
        const { onAccept, id } = pendingCall[0];

        await onAccept(id);

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining(`/v1/friends/requests/${id}`),
            expect.objectContaining({ method: 'PATCH' })
        );
    });

    test('logs an error when accept request fails', async () => {
        const utils = render(<FriendTab />);
        await openModal(utils);

        const pendingCall = mockFriendEntry.mock.calls.find((c) => c[0].status === 'pending');
        const { onAccept, id } = pendingCall[0];

        (global.fetch as jest.Mock).mockImplementationOnce(() =>
            Promise.resolve({ ok: false, status: 400, statusText: 'Bad Request', json: async () => ({}) })
        );

        await onAccept(id);

        expect(consoleErrorSpy).toHaveBeenCalled();
    });
});

describe('FriendTab - handleDeclineFriend', () => {
    test('calls PATCH endpoint and removes friend from list', async () => {
        const utils = render(<FriendTab />);
        await openModal(utils);

        const pendingCall = mockFriendEntry.mock.calls.find((c) => c[0].status === 'pending');
        const { onReject, id } = pendingCall[0];

        await onReject(id);

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining(`/v1/friends/requests/${id}`),
            expect.objectContaining({ method: 'PATCH' })
        );
    });

    test('logs an error when decline request fails', async () => {
        const utils = render(<FriendTab />);
        await openModal(utils);

        const pendingCall = mockFriendEntry.mock.calls.find((c) => c[0].status === 'pending');
        const { onReject, id } = pendingCall[0];

        (global.fetch as jest.Mock).mockImplementationOnce(() =>
            Promise.resolve({ ok: false, status: 400, statusText: 'Bad Request', json: async () => ({}) })
        );

        await onReject(id);

        expect(consoleErrorSpy).toHaveBeenCalled();
    });
});

describe('FriendTab - handleDeleteFriend', () => {
    test('calls DELETE endpoint and removes friend from list', async () => {
        const utils = render(<FriendTab />);
        await openModal(utils);

        const acceptedCall = mockFriendEntry.mock.calls.find((c) => c[0].status === 'accepted');
        const { onDelete, id } = acceptedCall[0];

        await onDelete(id);

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining(`/v1/friends/${id}`),
            expect.objectContaining({ method: 'DELETE' })
        );
    });

    test('logs an error when delete request fails', async () => {
        const utils = render(<FriendTab />);
        await openModal(utils);

        const acceptedCall = mockFriendEntry.mock.calls.find((c) => c[0].status === 'accepted');
        const { onDelete, id } = acceptedCall[0];

        (global.fetch as jest.Mock).mockImplementationOnce(() =>
            Promise.resolve({ ok: false, status: 400, statusText: 'Bad Request', json: async () => ({}) })
        );

        await onDelete(id);

        expect(consoleErrorSpy).toHaveBeenCalled();
    });
});

describe('FriendTab - Add Friend Modal / sendFriendRequest', () => {
    test('opens the add-friend prompt when "+ Add Friend" is pressed', async () => {
        const utils = render(<FriendTab />);
        await waitFor(() => expect(utils.queryByText('Anna')).toBeTruthy());

        fireEvent.press(utils.getByText('+ Add Friend'));

        expect(utils.getByText('Friend Request senden')).toBeTruthy();
    });

    test('typing into the input updates the friend code value', async () => {
        const utils = render(<FriendTab />);
        await waitFor(() => expect(utils.queryByText('Anna')).toBeTruthy());

        fireEvent.press(utils.getByText('+ Add Friend'));
        const input = utils.getByPlaceholderText('Friend Code eingeben');

        fireEvent.changeText(input, 'XYZ999');

        expect(input.props.value).toBe('XYZ999');
    });

    test('pressing Cancel closes the prompt without sending a request', async () => {
        const utils = render(<FriendTab />);
        await waitFor(() => expect(utils.queryByText('Anna')).toBeTruthy());

        fireEvent.press(utils.getByText('+ Add Friend'));
        fireEvent.press(utils.getByText('Cancel'));

        expect(utils.queryByText('Friend Request senden')).toBeNull();
    });

    test('pressing Send triggers a POST request and closes the prompt', async () => {
        const utils = render(<FriendTab />);
        await waitFor(() => expect(utils.queryByText('Anna')).toBeTruthy());

        fireEvent.press(utils.getByText('+ Add Friend'));
        const input = utils.getByPlaceholderText('Friend Code eingeben');
        fireEvent.changeText(input, 'XYZ999');
        fireEvent.press(utils.getByText('Send'));

        await waitFor(() => {
            expect(global.fetch).toHaveBeenCalledWith(
                expect.stringContaining('/v1/friends/requests/XYZ999'),
                expect.objectContaining({ method: 'POST' })
            );
        });

        await waitFor(() => {
            expect(utils.queryByText('Friend Request senden')).toBeNull();
        });
    });

    test('logs an error when sending the friend request fails', async () => {
        const utils = render(<FriendTab />);
        await waitFor(() => expect(utils.queryByText('Anna')).toBeTruthy());

        fireEvent.press(utils.getByText('+ Add Friend'));
        const input = utils.getByPlaceholderText('Friend Code eingeben');
        fireEvent.changeText(input, 'BADCODE');

        (global.fetch as jest.Mock).mockImplementationOnce(() =>
            Promise.resolve({ ok: false, status: 404, statusText: 'Not Found', json: async () => ({}) })
        );

        fireEvent.press(utils.getByText('Send'));

        await waitFor(() => expect(consoleErrorSpy).toHaveBeenCalled());
    });
});