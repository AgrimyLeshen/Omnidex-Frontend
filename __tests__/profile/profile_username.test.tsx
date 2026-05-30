import Profile from '@/components/profile/profile';
import { profileData } from '@/constants/dummyDataAchievements';
import { render } from '@testing-library/react-native';


describe("", () => {
    test("Is Username displayed correctly", () => {
        const profileRender = render(
            <Profile 
                name={profileData.name}
                xp={profileData.xp}
                profilePic={profileData.profilePic}
                level={profileData.level}  
            />
        );

        expect(profileRender.getByText(profileData.name)).toBeTruthy();
        expect(profileRender.getByText(`Level ${profileData.level}`)).toBeTruthy();
    });

}) 
