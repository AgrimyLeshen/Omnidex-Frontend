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

jest.mock('@/components/profile/achievements-entry', () => {
    const React = require('react');
    return jest.fn(() => null);
});

jest.mock('@/components/profile/achievements-entry-preview', () => {
    const React = require('react');
    return jest.fn(() => null);
});



import AchievementsEntry from '@/components/profile/achievements-entry';
import AchievementsEntryPreview from '@/components/profile/achievements-entry-preview';
import AchievementsTab from '@/components/profile/achievements-tab';
import { achievementsData } from '@/constants/dummyDataAchievements';
import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

const mockAchievementsEntry = AchievementsEntry as jest.Mock;
const mockAchievementsEntryPreview = AchievementsEntryPreview as jest.Mock;

beforeEach(() => {
    mockAchievementsEntry.mockClear();
    mockAchievementsEntryPreview.mockClear();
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

    test('renders at most 4 AchievementsEntryPreview items', () => {
        render(<AchievementsTab />);
        expect(mockAchievementsEntryPreview.mock.calls.length).toBeLessThanOrEqual(4);
    });

    test('renders AchievementsEntryPreview with correct props', () => {
        render(<AchievementsTab />);
        const firstCall = mockAchievementsEntryPreview.mock.calls[0][0];
        const firstData = achievementsData[0];
        expect(firstCall.xpForAchievement).toBe(firstData.xpForAchievement);
        expect(firstCall.xpUser).toBe(firstData.xpUser);
        expect(firstCall.icon).toBe(firstData.icon);
        expect(firstCall.isDone).toBe(firstData.isDone);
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

    test('modal renders all AchievementsEntry items when open', () => {
        render(<AchievementsTab />);
        const { getByText } = render(<AchievementsTab />);
        fireEvent.press(getByText(/Mehr/));
        expect(mockAchievementsEntry.mock.calls.length).toBe(achievementsData.length);
    });

    test('AchievementsEntry receives correct props when modal is open', () => {
        const { getByText } = render(<AchievementsTab />);
        fireEvent.press(getByText(/Mehr/));
        const firstCall = mockAchievementsEntry.mock.calls[0][0];
        const firstData = achievementsData[0];
        expect(firstCall.name).toBe(firstData.name);
        expect(firstCall.isDone).toBe(firstData.isDone);
        expect(firstCall.icon).toBe(firstData.icon);
        expect(firstCall.xpUser).toBe(firstData.xpUser);
        expect(firstCall.xpForAchievement).toBe(firstData.xpForAchievement);
        expect(firstCall.xpForAchievementReward).toBe(firstData.xpForAchievementReward);
    });
});