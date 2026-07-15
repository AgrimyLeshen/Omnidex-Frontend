jest.mock('@/components/ui/progressBar', () => {
    const React = require('react');
    return jest.fn(() => null);
});

jest.mock('@/assets/images/TaskDone.png', () => 'mocked-taskdone', { virtual: true });

import AchievementsEntryPreview from '@/components/profile/achievements-entry-preview';
import ProgressBar from '@/components/ui/progressBar';
import { render } from '@testing-library/react-native';
import React from 'react';

const mockProgressBar = ProgressBar as jest.Mock;

beforeEach(() => {
    mockProgressBar.mockClear();
});

const baseProps = {
    icon: { uri: 'mocked-icon' },
    isDone: false,
    currentProgress: 50,
    required: 100,
    achievementReward: 200,
    name: 'Test Achievement',
    id: 1,
};

describe('AchievementsEntryPreview', () => {

    test('renders without crashing', () => {
        expect(() => render(<AchievementsEntryPreview {...baseProps} />)).not.toThrow();
    });

    test('renders the image with accessibilityLabel', () => {
        const { getByLabelText } = render(<AchievementsEntryPreview {...baseProps} />);
        expect(getByLabelText('AchievementsEntry Picture')).toBeTruthy();
    });


    test('uses icon when isDone is false', () => {
        const { getByLabelText } = render(<AchievementsEntryPreview {...baseProps} isDone={false} />);
        const image = getByLabelText('AchievementsEntry Picture');
        expect(image.props.source).toEqual([baseProps.icon]);
    });

    test('uses TaskDone image when isDone is true', () => {
        const { getByLabelText } = render(<AchievementsEntryPreview {...baseProps} isDone={true} />);
        const image = getByLabelText('AchievementsEntry Picture');
        expect(image.props.source).toEqual([{ uri: 'mocked-taskdone' }]);
    });
    test('passes correct progress to ProgressBar', () => {
        render(<AchievementsEntryPreview {...baseProps} currentProgress={50} required={100} />);
        const props = mockProgressBar.mock.calls[0][0];
        expect(props.progress).toBe(50);
    });

    test('passes 0 progress when xpUser is 0', () => {
        render(<AchievementsEntryPreview {...baseProps} currentProgress={0} required={100} />);
        const props = mockProgressBar.mock.calls[0][0];
        expect(props.progress).toBe(0);
    });

    test('passes 100 progress when xpUser equals xpForAchievement', () => {
        render(<AchievementsEntryPreview {...baseProps} currentProgress={100} required={100} />);
        const props = mockProgressBar.mock.calls[0][0];
        expect(props.progress).toBe(100);
    });

    test('passes isDone correctly to ProgressBar when false', () => {
        render(<AchievementsEntryPreview {...baseProps} isDone={false} />);
        const props = mockProgressBar.mock.calls[0][0];
        expect(props.isTaskDone).toBe(false);
    });

    test('passes isDone correctly to ProgressBar when true', () => {
        render(<AchievementsEntryPreview {...baseProps} isDone={true} />);
        const props = mockProgressBar.mock.calls[0][0];
        expect(props.isTaskDone).toBe(true);
    });
});