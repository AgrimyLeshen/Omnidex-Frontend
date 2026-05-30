import Profile from '@/components/profile/profile';
import { profileData } from '@/constants/dummyDataAchievements';
import { render } from '@testing-library/react-native';

jest.mock('react-native-circular-progress', () => ({
    AnimatedCircularProgress: ({ children }: any) => children ?? null,
}));

describe('Profile', () => {
    test('Username and level are displayed correctly', () => {
        const { getByText } = render(
            <Profile
                name={profileData.name}
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );

        expect(getByText(profileData.name)).toBeTruthy();
        expect(getByText(`Level ${profileData.level}`)).toBeTruthy();
    });

    test('Level 0 is displayed correctly', () => {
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

    test('Empty username is handled', () => {
        const { queryByText } = render(
            <Profile
                name=""
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={profileData.level}
            />
        );

        expect(queryByText(profileData.name)).toBeNull();
    });

    test('Renders without crashing when xp is 0', () => {
        expect(() =>
            render(
                <Profile
                    name={profileData.name}
                    xp={0}
                    profilePic={profileData.profilePic}
                    level={profileData.level}
                />
            )
        ).not.toThrow();
    });

    test('Renders without crashing when xp is undefined', () => {
        expect(() =>
            render(
                <Profile
                    name={profileData.name}
                    xp={undefined}
                    profilePic={profileData.profilePic}
                    level={profileData.level}
                />
            )
        ).not.toThrow();
    });

    test('Renders without crashing when xp is 100', () => {
        expect(() =>
            render(
                <Profile
                    name={profileData.name}
                    xp={100}
                    profilePic={profileData.profilePic}
                    level={profileData.level}
                />
            )
        ).not.toThrow();
    });
});