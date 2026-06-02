jest.mock('expo-image', () => {
    const React = require('react');
    return {
        Image: (props: any) => React.createElement('Image', props),
    };
});

jest.mock('@/components/ui/progressBar', () => {
    const React = require('react');
    return jest.fn(() => null);
});

jest.mock('@/assets/images/TaskDone.png', () => 'mocked-taskdone', { virtual: true });

import AchievementsEntry from '@/components/profile/achievements-entry';
import ProgressBar from '@/components/ui/progressBar';
import { render } from '@testing-library/react-native';
import { Image } from 'expo-image';
import React from 'react';

const mockProgressBar = ProgressBar as jest.Mock;

beforeEach(() => {
    mockProgressBar.mockClear();
});

const baseProps = {
    xpUser: 50,
    xpForAchievement: 100,
    xpForAchievementReward: 200,
    name: 'Test Achievement',
    isDone: false,
    icon: { uri: 'mocked-icon' },
};

describe('AchievementsEntry', () => {
    test('renders without crashing', () => {
        expect(() => render(<AchievementsEntry {...baseProps} />)).not.toThrow();
    });

    test('renders achievement name correctly', () => {
        const { getByText } = render(<AchievementsEntry {...baseProps} />);
        expect(getByText(`Aufgabe: ${baseProps.name}`)).toBeTruthy();
    });

    test('renders xp progress correctly', () => {
        const { getByText } = render(<AchievementsEntry {...baseProps} />);
        expect(getByText(`${baseProps.xpUser}/${baseProps.xpForAchievement}`)).toBeTruthy();
    });

    test('renders xp reward correctly', () => {
        const { getByText } = render(<AchievementsEntry {...baseProps} />);
        expect(getByText(`+${baseProps.xpForAchievementReward} EXP`)).toBeTruthy();
    });

    test('uses icon when isDone is false', () => {
        const { UNSAFE_getAllByType } = render(<AchievementsEntry {...baseProps} isDone={false} />);
        const image = UNSAFE_getAllByType(Image)[0];
        expect(image.props.source).toEqual(baseProps.icon);
    });

    test('uses TaskDone image when isDone is true', () => {
        const { UNSAFE_getAllByType } = render(<AchievementsEntry {...baseProps} isDone={true} />);
        const image = UNSAFE_getAllByType(Image)[0];
        expect(image.props.source).toBe('mocked-taskdone');
    });

    test('passes correct progress to ProgressBar', () => {
        render(<AchievementsEntry {...baseProps} xpUser={50} xpForAchievement={100} />);
        const props = mockProgressBar.mock.calls[0][0];
        expect(props.progress).toBe(50);
    });

    test('passes 0 progress when xpUser is 0', () => {
        render(<AchievementsEntry {...baseProps} xpUser={0} />);
        const props = mockProgressBar.mock.calls[0][0];
        expect(props.progress).toBe(0);
    });

    test('passes 100 progress when achievement is complete', () => {
        render(<AchievementsEntry {...baseProps} xpUser={100} xpForAchievement={100} />);
        const props = mockProgressBar.mock.calls[0][0];
        expect(props.progress).toBe(100);
    });

    test('passes isDone false to ProgressBar', () => {
        render(<AchievementsEntry {...baseProps} isDone={false} />);
        expect(mockProgressBar.mock.calls[0][0].isTaskDone).toBe(false);
    });

    test('passes isDone true to ProgressBar', () => {
        render(<AchievementsEntry {...baseProps} isDone={true} />);
        expect(mockProgressBar.mock.calls[0][0].isTaskDone).toBe(true);
    });
});