jest.mock('react-native-circular-progress', () => ({
    AnimatedCircularProgress: jest.fn(() => null),
}));

jest.mock('expo-image', () => {
    const React = require('react');
    return {
        Image: (props: any) => React.createElement('Image', props),
    };
});

import Profile from '@/components/profile/profile';
import { profileData } from '@/constants/dummyDataAchievements';
import { render } from '@testing-library/react-native';
import { Image } from 'expo-image';
import React from 'react';

const mockCircularProgress = require('react-native-circular-progress').AnimatedCircularProgress;

beforeEach(() => {
    mockCircularProgress.mockClear();
});

describe('Profile', () => {

    test('renders without crashing', () => {
        expect(() =>
            render(
                <Profile
                    name={profileData.name}
                    xp={profileData.xp}
                    profilePic={profileData.profilePic}
                    level={profileData.level}
                />
            )
        ).not.toThrow();
    });


    test('displays the username correctly', () => {
        const { getByText } = render(
            <Profile
                name={profileData.name}
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );
        expect(getByText(profileData.name)).toBeTruthy();
    });

    test('empty name falls back to Unknown', () => {
        const { getByText } = render(
            <Profile
                name=""
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );
        expect(getByText('Unknown')).toBeTruthy();
    });

    test('whitespace-only name falls back to Unknown', () => {
        const { getByText } = render(
            <Profile
                name="   "
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );
        expect(getByText('Unknown')).toBeTruthy();
    });

    test('undefined name falls back to Unknown', () => {
        const { getByText } = render(
            <Profile
                name={undefined as any}
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );
        expect(getByText('Unknown')).toBeTruthy();
    });

    test('displays the level correctly', () => {
        const { getByText } = render(
            <Profile
                name={profileData.name}
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );
        expect(getByText(`Level ${profileData.level}`)).toBeTruthy();
    });

    test('level 0 is displayed correctly', () => {
        const { getByText } = render(
            <Profile
                name={profileData.name}
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={0}
            />
        );
        expect(getByText('Level 0')).toBeTruthy();
    });

    test('undefined level falls back to 0', () => {
        const { getByText } = render(
            <Profile
                name={profileData.name}
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={undefined}
            />
        );
        expect(getByText('Level 0')).toBeTruthy();
    });


    test('xp is passed correctly to AnimatedCircularProgress', () => {
        render(
            <Profile
                name={profileData.name}
                xp={75}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );
        const props = mockCircularProgress.mock.calls[0][0];
        expect(props.fill).toBe(75);
    });

    test('xp 0 is passed correctly', () => {
        render(
            <Profile
                name={profileData.name}
                xp={0}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );
        const props = mockCircularProgress.mock.calls[0][0];
        expect(props.fill).toBe(0);
    });

    test('xp 100 is passed correctly', () => {
        render(
            <Profile
                name={profileData.name}
                xp={100}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );
        const props = mockCircularProgress.mock.calls[0][0];
        expect(props.fill).toBe(100);
    });

    test('undefined xp falls back to 0', () => {
        render(
            <Profile
                name={profileData.name}
                xp={undefined}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );
        const props = mockCircularProgress.mock.calls[0][0];
        expect(props.fill).toBe(0);
    });

    test('onAnimationComplete callback logs correctly', () => {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        render(
            <Profile
                name={profileData.name}
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );

        const props = mockCircularProgress.mock.calls[0][0];
        props.onAnimationComplete();

        expect(consoleSpy).toHaveBeenCalledWith('onAnimationComplete');
        consoleSpy.mockRestore();
    });

    test('profilePic is passed to Image', () => {
        const { UNSAFE_getAllByType } = render(
            <Profile
                name={profileData.name}
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );
        const images = UNSAFE_getAllByType(Image);
        expect(images.length).toBeGreaterThan(0);
    });
});