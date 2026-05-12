
import { Achievements } from "@/app/types/achievement";

export const achievementsData: Achievements[] = [
  {
    name: "Goone 5 mal",
    icon: require('@/assets/images/e2b42504ed5643b.webp'),
    isDone: false,
    xp: 30,
    xpForAchievement: 60,
    xpForAchievementDone: 140
  },
  {
    name: "Erste Schritte",
    icon: require('@/assets/images/1375106.png'),
    isDone: true,
    xp: 100,
    xpForAchievement: 100,
    xpForAchievementDone: 200
  },
  {
    name: "Schnellläufer",
    icon: require('@/assets/images/e2b42504ed5643b.webp'),
    isDone: false,
    xp: 10,
    xpForAchievement: 50,
    xpForAchievementDone: 80
  },
  {
    name: "Meister der Ausdauer",
    icon: require('@/assets/images/1375106.png'),
    isDone: false,
    xp: 45,
    xpForAchievement: 200,
    xpForAchievementDone: 500
  },
  {
    name: "Täglicher Held",
    icon: require('@/assets/images/e2b42504ed5643b.webp'),
    isDone: true,
    xp: 75,
    xpForAchievement: 75,
    xpForAchievementDone: 150
  },
  {
    name: "Unaufhaltsam",
    icon: require('@/assets/images/1375106.png'),
    isDone: false,
    xp: 5,
    xpForAchievement: 30,
    xpForAchievementDone: 60
  },
  {
    name: "Levelaufstieg",
    icon: require('@/assets/images/e2b42504ed5643b.webp'),
    isDone: false,
    xp: 120,
    xpForAchievement: 300,
    xpForAchievementDone: 750
  },
  {
    name: "Comeback Kid",
    icon: require('@/assets/images/1375106.png'),
    isDone: true,
    xp: 50,
    xpForAchievement: 50,
    xpForAchievementDone: 100
  }
];