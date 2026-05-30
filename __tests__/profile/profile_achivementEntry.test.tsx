import AchievementsEntry from "@/components/profile/achievements-entry";
import { achievementsData } from "@/constants/dummyDataAchievements";
import { render } from "@testing-library/react-native";

describe("achievementEntry", () => {
    const achievement = achievementsData[0];

    test("renders achievement name correctly", () => {
        const { getByText } = render(
            <AchievementsEntry
                xpUser={achievement.xpUser}
                xpForAchievement={achievement.xpForAchievement}
                xpForAchievementReward={achievement.xpForAchievementReward}
                name={achievement.name}
                isDone={achievement.isDone}
                icon={achievement.icon}
            />
        );

        expect(getByText(`Aufgabe: ${achievement.name}`)).toBeTruthy();
    });

    test("renders xp progress correctly", () => {
        const { getByText } = render(
            <AchievementsEntry
                xpUser={achievement.xpUser}
                xpForAchievement={achievement.xpForAchievement}
                xpForAchievementReward={achievement.xpForAchievementReward}
                name={achievement.name}
                isDone={achievement.isDone}
                icon={achievement.icon}
            />
        );

        expect(
            getByText(`${achievement.xpUser}/${achievement.xpForAchievement}`)
        ).toBeTruthy();
    });

    test("renders xp reward correctly", () => {
        const { getByText } = render(
            <AchievementsEntry
                xpUser={achievement.xpUser}
                xpForAchievement={achievement.xpForAchievement}
                xpForAchievementReward={achievement.xpForAchievementReward}
                name={achievement.name}
                isDone={achievement.isDone}
                icon={achievement.icon}
            />
        );

        expect(
            getByText(`+${achievement.xpForAchievementReward} EXP`)
        ).toBeTruthy();
    });

});