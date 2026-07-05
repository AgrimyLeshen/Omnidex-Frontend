import TabTwoScreen from '@/app/(tabs)/profile'; // ggf. Pfad anpassen
import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import React from 'react';
import { Alert } from 'react-native';
 
// ---------------------------------------------------------------------------
// Mocks: Layout / Navigation Basics
// ---------------------------------------------------------------------------
jest.mock('expo-linear-gradient', () => {
    const {View} = require('react-native');
    return {
        LinearGradient: ({children, ...props}: any) => <View {...props}>{children}</View>,
    };
});
 
jest.mock('react-native-safe-area-context', () => {
    const {View} = require('react-native');
    return {
        SafeAreaView: ({children, ...props}: any) => <View {...props}>{children}</View>,
    };
});
 
jest.mock('@expo/vector-icons', () => {
    const {Text} = require('react-native');
    return {
        Ionicons: (props: any) => <Text testID="logout-icon">{props.name}</Text>,
    };
});
 
jest.mock('expo-router', () => ({
    useFocusEffect: (callback: () => void) => {
        const React = require('react');
        React.useEffect(() => {
            callback();
        }, []);
    },
}));
 
// ---------------------------------------------------------------------------
// Mock: Auth-Context
// ---------------------------------------------------------------------------
const mockLoginWithRefreshToken = jest.fn().mockResolvedValue(undefined);
const mockLogout = jest.fn();
let mockUserId: number | null = 42;
 
jest.mock('@/app/(auth)/authContext', () => ({
    useAuth: () => ({
        userId: mockUserId,
        accessToken: 'test-access-token',
        loginWithRefreshToken: mockLoginWithRefreshToken,
        logout: mockLogout,
    }),
}));
 
// ---------------------------------------------------------------------------
// Mocks: Kind-Komponenten
// ---------------------------------------------------------------------------
jest.mock('@/components/profile/profile', () => (props: any) => {
    const {View, Text} = require('react-native');
    return (
        <View testID="profile">
            <Text testID="profile-name">{props.name}</Text>
            <Text testID="profile-level">{props.level}</Text>
            <Text testID="profile-xp">{props.xp}</Text>
        </View>
    );
});
 
jest.mock('@/components/profile/friend-tab', () => () => {
    const {View} = require('react-native');
    return <View testID="friend-tab"/>;
});
 
jest.mock('@/components/profile/achievements-entry', () => (props: any) => {
    const {View, Text} = require('react-native');
    return (
        <View testID="achievements-entry">
            <Text testID="entry-name">{props.name}</Text>
            <Text testID="entry-current">{props.currentProgress}</Text>
            <Text testID="entry-required">{props.required}</Text>
            <Text testID="entry-reward">{props.achievementReward}</Text>
        </View>
    );
});
 
jest.mock('@/components/profile/achievements-tab', () => () => {
    const {View} = require('react-native');
    return <View testID="achievements-tab"/>;
});
 
// ---------------------------------------------------------------------------
// Fixtures / Helpers
// ---------------------------------------------------------------------------
const userFixture = {
    id: 42,
    name: 'Ash Ketchum',
    profile_picture_key: 'https://example.com/ash.png',
    email: 'ash@example.com',
    friend_code: 'ASH-1234',
};
 
// Achievements-Liste, wie sie /v1/achievements liefert
const achievementsFixture = [
    {id: 1, name: 'Erster Fang', required: 1, icon: 'catch', achievementReward: 10},
    {id: 2, name: 'Sammler', required: 50, icon: 'collect', achievementReward: 50},
    {id: 3, name: 'Meister', required: 100, icon: 'master', achievementReward: 100},
];
 
// Fortschritt, wie ihn /v1/achievements/progress liefert
const progressFixture = [
    {achievement_id: 1, currentProgress: 1, isDone: true},
    {achievement_id: 2, currentProgress: 20, isDone: false},
    {achievement_id: 3, currentProgress: 0, isDone: false},
];
 
function jsonResponse(body: any, ok = true, status = 200) {
    return {ok, status, json: async () => body};
}
 
/**
 * Richtet fetch so ein, dass die vier vom Screen ausgelösten Requests
 * (User, Achievements x2 für Progress-Berechnung, Achievements x2 für
 * Top-Achievement-Berechnung) beantwortet werden. Die Reihenfolge im
 * Code ist: fetchUserProfile, fetchAchievementProgress (achievements,
 * progress), fetchTopAchievement (achievements, progress).
 */
function mockAllFetches({
    user = userFixture,
    userOk = true,
    achievements = achievementsFixture,
    achievementsOk = true,
    progress = progressFixture,
    progressOk = true,
}: any = {}) {
    (global.fetch as jest.Mock)
        .mockResolvedValueOnce(jsonResponse({user}, userOk))
        .mockResolvedValueOnce(jsonResponse(achievements, achievementsOk))
        .mockResolvedValueOnce(jsonResponse(progress, progressOk))
        .mockResolvedValueOnce(jsonResponse(achievements, achievementsOk))
        .mockResolvedValueOnce(jsonResponse(progress, progressOk));
}
 
beforeEach(() => {
    global.fetch = jest.fn();
    mockLoginWithRefreshToken.mockClear();
    mockLogout.mockClear();
    mockUserId = 42;
    jest.spyOn(Alert, 'alert');
    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(console, 'log').mockImplementation(() => {});
});
 
afterEach(() => {
    jest.restoreAllMocks();
});
 
// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('TabTwoScreen (Profil)', () => {
    it('zeigt "Loading..." an, bis die Nutzerdaten geladen sind', () => {
        (global.fetch as jest.Mock).mockReturnValue(new Promise(() => {})); // hängt bewusst
        const {getByTestId} = render(<TabTwoScreen/>);
 
        expect(getByTestId('profile-name').props.children).toBe('Loading...');
    });
 
    it('lädt das Nutzerprofil und zeigt Name im Profile-Component', async () => {
        mockAllFetches();
        const {getByTestId} = render(<TabTwoScreen/>);
 
        await waitFor(() => {
            expect(getByTestId('profile-name').props.children).toBe('Ash Ketchum');
        });
 
        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining('/v1/users/42'),
            expect.objectContaining({
                method: 'GET',
                headers: expect.objectContaining({Authorization: 'Bearer test-access-token'}),
            })
        );
    });
 
    it('lädt keine Nutzerdaten, wenn userId null ist', async () => {
        mockUserId = null;
        mockAllFetches();
        render(<TabTwoScreen/>);
 
        await waitFor(() => {
            // Nur die 4 Achievement-Requests sollten gefeuert sein, kein /v1/users/... Call
            const calledUserEndpoint = (global.fetch as jest.Mock).mock.calls.some(
                (call: any[]) => String(call[0]).includes('/v1/users/')
            );
            expect(calledUserEndpoint).toBe(false);
        });
    });
 
    it('berechnet XP korrekt aus abgeschlossenen Achievements', async () => {
        mockAllFetches();
        const {getByTestId} = render(<TabTwoScreen/>);
 
        // Nur Achievement 1 (Reward 10) ist isDone -> xp = 10
        await waitFor(() => {
            expect(getByTestId('profile-xp').props.children).toBe(10);
        });
        expect(getByTestId('profile-level').props.children).toBe(0); // floor(10/100)
    });
 
    it('summiert XP mehrerer abgeschlossener Achievements und berechnet das Level', async () => {
        mockAllFetches({
            progress: [
                {achievement_id: 1, currentProgress: 1, isDone: true}, // +10
                {achievement_id: 2, currentProgress: 50, isDone: true}, // +50
                {achievement_id: 3, currentProgress: 100, isDone: true}, // +100
            ],
        });
        const {getByTestId} = render(<TabTwoScreen/>);
 
        await waitFor(() => {
            expect(getByTestId('profile-xp').props.children).toBe(60); // 160 % 100
        });
        expect(getByTestId('profile-level').props.children).toBe(1); // floor(160/100)
    });
 
    it('zeigt das Achievement mit dem geringsten verbleibenden Fortschritt als "nächstes Ziel"', async () => {
        mockAllFetches();
        const {getByTestId} = render(<TabTwoScreen/>);
 
        // Achievement 2: 50 - 20 = 30 verbleibend; Achievement 3: 100 - 0 = 100 verbleibend
        // Achievement 1 ist bereits done -> ausgeschlossen
        // => Achievement 2 ("Sammler") sollte als nächstes Ziel angezeigt werden
        await waitFor(() => {
            expect(getByTestId('entry-name').props.children).toBe('Sammler');
        });
        expect(getByTestId('entry-current').props.children).toBe(20);
        expect(getByTestId('entry-required').props.children).toBe(50);
    });
 
    it('ruft loginWithRefreshToken auf, wenn das Laden des Nutzerprofils fehlschlägt', async () => {
        mockAllFetches({userOk: false});
        render(<TabTwoScreen/>);
 
        await waitFor(() => {
            expect(mockLoginWithRefreshToken).toHaveBeenCalled();
        });
    });
 
    it('ruft loginWithRefreshToken auf, wenn das Laden der Achievements fehlschlägt', async () => {
        mockAllFetches({achievementsOk: false});
        render(<TabTwoScreen/>);
 
        await waitFor(() => {
            expect(mockLoginWithRefreshToken).toHaveBeenCalled();
        });
    });
 
    it('zeigt einen Bestätigungsdialog beim Logout-Button und loggt erst nach Bestätigung aus', async () => {
        mockAllFetches();
        const {getByTestId} = render(<TabTwoScreen/>);
 
        await waitFor(() => expect(getByTestId('profile-name').props.children).toBe('Ash Ketchum'));
 
        fireEvent.press(getByTestId('logout-icon').parent as any);
 
        expect(Alert.alert).toHaveBeenCalledWith(
            'Wirkich ausloggen?',
            'Möchtest du dich wirklich ausloggen?',
            expect.any(Array)
        );
        expect(mockLogout).not.toHaveBeenCalled();
 
        const alertCall = (Alert.alert as jest.Mock).mock.calls[0];
        const buttons = alertCall[2];
        const confirmButton = buttons.find((b: any) => b.text === 'Ausloggen');
 
        act(() => {
            confirmButton.onPress();
        });
 
        expect(mockLogout).toHaveBeenCalledTimes(1);
    });
 
    it('loggt nicht aus, wenn im Alert "Abbrechen" gewählt wird', async () => {
        mockAllFetches();
        const {getByTestId} = render(<TabTwoScreen/>);
 
        await waitFor(() => expect(getByTestId('profile-name').props.children).toBe('Ash Ketchum'));
 
        fireEvent.press(getByTestId('logout-icon').parent as any);
 
        const alertCall = (Alert.alert as jest.Mock).mock.calls[0];
        const buttons = alertCall[2];
        const cancelButton = buttons.find((b: any) => b.text === 'Abbrechen');
 
        expect(cancelButton.onPress).toBeUndefined();
        expect(mockLogout).not.toHaveBeenCalled();
    });
});
 
