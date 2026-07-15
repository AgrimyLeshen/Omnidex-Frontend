jest.mock('react-native-safe-area-context', () => {
    const React = require('react');
    return {
        SafeAreaView: ({ children }: any) => React.createElement('View', null, children),
    };
});

jest.mock('lucide-react-native', () => ({
    ArrowRight: () => null,
    X: () => {
        const React = require('react');
        const { Text } = require('react-native');
        return React.createElement(Text, null, '✕');
    },
}));


jest.mock('expo-router', () => {
    const { useEffect } = require('react');
    return {
        useFocusEffect: (callback: () => void) => useEffect(callback, []),
    };
});


jest.mock('@/app/(auth)/authContext', () => ({
    useAuth: () => ({
        userId: 'test-user',
        accessToken: 'mock-token',
        loginWithRefreshToken: jest.fn(),
    }),
}));

jest.mock('@/components/profile/achievements-entry', () => {
    return jest.fn(() => null);
});
jest.mock('@/components/profile/achievements-entry-preview', () => {
    return jest.fn(() => null);
});

import AchievementsEntry from '@/components/profile/achievements-entry';
import AchievementsEntryPreview from '@/components/profile/achievements-entry-preview';
import AchievementsTab from '@/components/profile/achievements-tab';
import { achievementsData } from '@/constants/dummyDataAchievements';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import React from 'react';

const mockAchievementsEntry = AchievementsEntry as jest.Mock;
const mockAchievementsEntryPreview = AchievementsEntryPreview as jest.Mock;

const mockProgress = achievementsData.map((a: any, index: number) => ({
    achievement_id: a.id ?? index,
    currentProgress: a.currentProgress ?? 0,
    isDone: a.isDone ?? false,
}));

beforeEach(() => {
    mockAchievementsEntry.mockClear();
    mockAchievementsEntryPreview.mockClear();

    global.fetch = jest.fn()
        .mockResolvedValueOnce({
            ok: true,
            json: async () => achievementsData.map((a: any, index: number) => ({
                id: a.id ?? index,
                name: a.name,
                required: a.required,
                icon: a.icon,
                achievementReward: a.achievementReward,
            })),
        })
        .mockResolvedValueOnce({
            ok: true,
            json: async () => mockProgress,
        }) as jest.Mock;
});

afterEach(() => {
    jest.restoreAllMocks();
});

describe('AchievementsTab', () => {
    test('renders without crashing', () => {
        expect(() => render(<AchievementsTab />)).not.toThrow();
    });

    test('renders section title', () => {
        const { getByText } = render(<AchievementsTab />);
        expect(getByText('Achievement')).toBeTruthy();
    });

    test('renders "Mehr" button', () => {
        const { getByText } = render(<AchievementsTab />);
        expect(getByText(/Mehr/)).toBeTruthy();
    });

    test('renders at most 4 AchievementsEntryPreview items', async () => {
        render(<AchievementsTab />);
        await waitFor(() => {
            expect(mockAchievementsEntryPreview.mock.calls.length).toBeGreaterThan(0);
        });
        expect(mockAchievementsEntryPreview.mock.calls.length).toBeLessThanOrEqual(4);
    });

    test('modal is not visible on initial render', () => {
        const { queryByText } = render(<AchievementsTab />);
        expect(queryByText('Achievements')).toBeNull();
    });

    test('modal opens when "Mehr" is pressed', () => {
        const { getByText } = render(<AchievementsTab />);
        fireEvent.press(getByText(/Mehr/));
        expect(getByText('Achievements')).toBeTruthy();
    });

    test('modal closes when ✕ is pressed', () => {
        const { getByText, queryByText } = render(<AchievementsTab />);
        fireEvent.press(getByText(/Mehr/));
        expect(getByText('Achievements')).toBeTruthy();
        fireEvent.press(getByText('✕'));
        expect(queryByText('Achievements')).toBeNull();
    });

    test('modal renders all AchievementsEntry items when open', async () => {
        const { getByText } = render(<AchievementsTab />);

        await waitFor(() => {
            expect(mockAchievementsEntryPreview.mock.calls.length).toBeGreaterThan(0);
        });

        fireEvent.press(getByText(/Mehr/));

        expect(mockAchievementsEntry.mock.calls.length).toBe(achievementsData.length);
    });

    test('AchievementsEntry receives correct props when modal is open', async () => {
        const { getByText } = render(<AchievementsTab />);

        await waitFor(() => {
            expect(mockAchievementsEntryPreview.mock.calls.length).toBeGreaterThan(0);
        });

        fireEvent.press(getByText(/Mehr/));

        const firstCall = mockAchievementsEntry.mock.calls[0][0];
        const firstData = achievementsData[0];

        expect(firstCall.name).toBe(firstData.name);
        expect(firstCall.icon).toBe(firstData.icon);
        expect(firstCall.required).toBe(firstData.required);
        expect(firstCall.achievementReward).toBe(firstData.achievementReward);
        expect(firstCall.currentProgress).toBe(firstData.currentProgress ?? 0);
        expect(firstCall.isDone).toBe(firstData.isDone ?? false);
    });
});


import { Modal } from 'react-native';

describe('AchievementsTab - Fehlerbehandlung', () => {
    test('logs error when achievements fetch fails (response not ok)', async () => {
        const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

        (global.fetch as jest.Mock)
            .mockReset()
            .mockResolvedValueOnce({
                ok: false,
                status: 500,
                statusText: 'Server Error',
                json: async () => ({}),
            })
            .mockResolvedValueOnce({
                ok: true,
                json: async () => mockProgress,
            });

        render(<AchievementsTab />);

        await waitFor(() => {
            expect(consoleErrorSpy).toHaveBeenCalledWith(
                'Error fetching achievements:',
                expect.anything()
            );
        });

        consoleErrorSpy.mockRestore();
    });

    test('logs error when achievements progress fetch fails (response not ok)', async () => {
        const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

        (global.fetch as jest.Mock)
            .mockReset()
            .mockResolvedValueOnce({
                ok: true,
                json: async () => achievementsData.map((a: any, index: number) => ({
                    id: a.id ?? index,
                    name: a.name,
                    required: a.required,
                    icon: a.icon,
                    achievementReward: a.achievementReward,
                })),
            })
            .mockResolvedValueOnce({
                ok: false,
                status: 500,
                statusText: 'Server Error',
                json: async () => ({}),
            });

        render(<AchievementsTab />);

        await waitFor(() => {
            expect(consoleErrorSpy).toHaveBeenCalledWith(
                'Error fetching achievements:',
                expect.anything()
            );
        });

        consoleErrorSpy.mockRestore();
    });
});

describe('AchievementsTab - Modal onRequestClose', () => {
    test('closes the modal when onRequestClose is triggered (e.g. Android back button)', async () => {
        const { getByText, queryByText, UNSAFE_getByType } = render(<AchievementsTab />);

        fireEvent.press(getByText(/Mehr/));
        expect(getByText('Achievements')).toBeTruthy();

        const modal = UNSAFE_getByType(Modal);
        fireEvent(modal, 'requestClose');

        expect(queryByText('Achievements')).toBeNull();
    });
});