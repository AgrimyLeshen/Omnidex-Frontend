jest.mock('@/app/(auth)/authContext', () => ({
    useAuth: () => ({
        accessToken: 'mock-token',
        loginWithRefreshToken: jest.fn(),
    }),
}));

jest.mock('expo-router', () => {
    const { useEffect } = require('react');
    return {
        useFocusEffect: (callback: () => void) => useEffect(callback, []),
    };
});

jest.mock('expo-linear-gradient', () => {
    const React = require('react');
    return {
        LinearGradient: ({ children, ...props }: any) =>
            React.createElement('View', props, children),
    };
});

jest.mock('react-native-safe-area-context', () => {
    const React = require('react');
    return {
        SafeAreaView: ({ children, ...props }: any) =>
            React.createElement('View', props, children),
    };
});

jest.mock('@/components/card', () => ({
    Card: jest.fn(() => null),
}));

jest.mock('@/assets/images/PICA.jpg', () => 'mocked-fallback-image');

import FeedScreen from '@/app/(tabs)/feed'; // Pfad ggf. anpassen
import { Card } from '@/components/card';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import React from 'react';
import { Pressable } from 'react-native';

const mockCard = Card as jest.Mock;

let mockFeedItems: any[] = [];
let consoleErrorSpy: jest.SpyInstance;

beforeEach(() => {
    mockCard.mockClear();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    mockFeedItems = [
        {
            id: 1,
            name: 'Pikachu',
            pictureUrl: 'pikachu.png',
            description: 'Ein gelbes Wesen',
            category: 'ELECTRIC',
            entryDate: '2026-01-15T00:00:00.000Z',
            firstDiscoveredUserId: 42,
        },
        {
            id: 2,
            name: 'Glumanda',
            pictureUrl: 'glumanda.png',
            description: 'Ein feuriges Wesen',
            category: 'FIRE',
            entryDate: '2026-01-16T00:00:00.000Z',
            firstDiscoveredUserId: 99,
        },
    ];

    global.fetch = jest.fn((url: string) => {
        if (url.endsWith('/v1/friends/feed')) {
            return Promise.resolve({
                ok: true,
                json: async () => ({ feed: mockFeedItems }),
            });
        }

        if (url.endsWith('/v1/users/42')) {
            return Promise.resolve({
                ok: true,
                json: async () => ({
                    user: { id: 42, name: 'Anna', profile_picture_key: 'anna.jpg' },
                }),
            });
        }

        if (url.endsWith('/v1/users/99')) {
            return Promise.resolve({
                ok: true,
                json: async () => ({
                    user: { id: 99, name: 'Ben', profile_picture_key: undefined },
                }),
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

describe('FeedScreen', () => {
    test('renders without crashing', () => {
        expect(() => render(<FeedScreen />)).not.toThrow();
    });

    test('shows loading indicator initially', () => {
        const { getByText } = render(<FeedScreen />);
        expect(getByText('Feed wird geladen ...')).toBeTruthy();
    });

    test('renders header title and subtitle', async () => {
        const { getByText } = render(<FeedScreen />);
        expect(getByText('Friend Feed')).toBeTruthy();
        expect(getByText('Neue Entdeckungen deiner Freunde')).toBeTruthy();

        await waitFor(() => {
            expect(mockCard.mock.calls.length).toBeGreaterThan(0);
        });
    });

    test('fetches feed and renders items with resolved friend names', async () => {
        const { queryByText } = render(<FeedScreen />);

        await waitFor(() => {
            expect(queryByText('Anna')).toBeTruthy();
        });

        expect(queryByText('Ben')).toBeTruthy();
        expect(mockCard).toHaveBeenCalledTimes(2);
    });

    test('passes correct props to Card, including lowercased category', async () => {
        const { queryByText } = render(<FeedScreen />);

        await waitFor(() => {
            expect(queryByText('Anna')).toBeTruthy();
        });

        const firstCardProps = mockCard.mock.calls[0][0];
        expect(firstCardProps.id).toBe(1);
        expect(firstCardProps.name).toBe('Pikachu');
        expect(firstCardProps.category).toBe('electric');
        expect(firstCardProps.img).toBe('pikachu.png');
        expect(firstCardProps.size).toBe('grid');
    });

    test('shows fallback name when friend user fetch fails', async () => {
        (global.fetch as jest.Mock).mockImplementation((url: string) => {
            if (url.endsWith('/v1/friends/feed')) {
                return Promise.resolve({
                    ok: true,
                    json: async () => ({ feed: [mockFeedItems[0]] }),
                });
            }
            return Promise.resolve({
                ok: false,
                status: 404,
                statusText: 'Not Found',
                json: async () => ({}),
            });
        });

        const { queryByText } = render(<FeedScreen />);

        await waitFor(() => {
            expect(queryByText('Unbekannter Freund')).toBeTruthy();
        });
    });

    test('shows empty state when feed is empty', async () => {
        (global.fetch as jest.Mock).mockImplementation((url: string) => {
            if (url.endsWith('/v1/friends/feed')) {
                return Promise.resolve({
                    ok: true,
                    json: async () => ({ feed: [] }),
                });
            }
            return Promise.resolve({ ok: true, json: async () => ({}) });
        });

        const { queryByText } = render(<FeedScreen />);

        await waitFor(() => {
            expect(queryByText('Noch keine Entdeckungen')).toBeTruthy();
        });

        expect(
            queryByText('Wenn deine Freunde neue Karten entdecken, erscheinen sie hier.')
        ).toBeTruthy();
    });

    test('logs an error and stops loading when feed fetch fails', async () => {
        (global.fetch as jest.Mock).mockImplementation(() =>
            Promise.resolve({
                ok: false,
                status: 500,
                statusText: 'Server Error',
                json: async () => ({}),
            })
        );

        const { queryByText } = render(<FeedScreen />);

        await waitFor(() => {
            expect(consoleErrorSpy).toHaveBeenCalledWith(
                'Error fetching friends feed:',
                expect.anything()
            );
        });

        expect(queryByText('Feed wird geladen ...')).toBeNull();
    });

    test('opens the card modal when a feed card is pressed', async () => {
        const { queryByText } = render(<FeedScreen />);

        await waitFor(() => {
            expect(mockCard.mock.calls.length).toBeGreaterThan(0);
        });

        const firstCardProps = mockCard.mock.calls[0][0];
        firstCardProps.onPress();

        await waitFor(() => {
            const fullCardCall = mockCard.mock.calls.find(
                (call) => call[0].size === 'full'
            );
            expect(fullCardCall).toBeTruthy();
            expect(fullCardCall[0].id).toBe(1);
            expect(fullCardCall[0].name).toBe('Pikachu');
        });
    });

    test('closes the card modal when the overlay is pressed', async () => {
        const { UNSAFE_getByType } = render(<FeedScreen />);

        await waitFor(() => {
            expect(mockCard.mock.calls.length).toBeGreaterThan(0);
        });

        const firstCardProps = mockCard.mock.calls[0][0];
        firstCardProps.onPress();

        await waitFor(() => {
            expect(mockCard.mock.calls.some((c) => c[0].size === 'full')).toBe(true);
        });

        mockCard.mockClear();

        const overlay = UNSAFE_getByType(Pressable);
        fireEvent.press(overlay);

        expect(mockCard.mock.calls.some((c) => c[0]?.size === 'full')).toBe(false);
    });

    test('pull-to-refresh triggers a new feed fetch', async () => {
        const { UNSAFE_getByType, queryByText } = render(<FeedScreen />);

        await waitFor(() => {
            expect(queryByText('Anna')).toBeTruthy();
        });

        const fetchCallsBefore = (global.fetch as jest.Mock).mock.calls.length;

        const flatList = UNSAFE_getByType(require('react-native').FlatList);
        flatList.props.refreshControl.props.onRefresh();

        await waitFor(() => {
            expect((global.fetch as jest.Mock).mock.calls.length).toBeGreaterThan(
                fetchCallsBefore
            );
        });
    });
});