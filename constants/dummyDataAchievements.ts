
import { Achievements } from "../lib/types/achievement";
import { Profil } from "../lib/types/profile";

export const achievementsData: Achievements[] = [
  {
    name: "Mach Fotos 5 mal",
    icon: require('@/assets/images/e2b42504ed5643b.webp'),
    isDone: false,
    xpUser: 30,
    xpForAchievement: 60,
    xpForAchievementReward: 140
  },
  {
    name: "Erste Schritte",
    icon: require('@/assets/images/1375106.png'),
    isDone: true,
    xpUser: 100,
    xpForAchievement: 100,
    xpForAchievementReward: 200
  },
  {
    name: "Schnellläufer",
    icon: require('@/assets/images/e2b42504ed5643b.webp'),
    isDone: false,
    xpUser: 10,
    xpForAchievement: 50,
    xpForAchievementReward: 80
  },
  {
    name: "Meister der Ausdauer",
    icon: require('@/assets/images/1375106.png'),
    isDone: false,
    xpUser: 45,
    xpForAchievement: 200,
    xpForAchievementReward: 500
  },
  {
    name: "Täglicher Held",
    icon: require('@/assets/images/e2b42504ed5643b.webp'),
    isDone: true,
    xpUser: 75,
    xpForAchievement: 75,
    xpForAchievementReward: 150
  },
  {
    name: "Unaufhaltsam",
    icon: require('@/assets/images/1375106.png'),
    isDone: false,
    xpUser: 5,
    xpForAchievement: 30,
    xpForAchievementReward: 60
  },
  {
    name: "Levelaufstieg",
    icon: require('@/assets/images/e2b42504ed5643b.webp'),
    isDone: false,
    xpUser: 120,
    xpForAchievement: 300,
    xpForAchievementReward: 750
  },
  {
    name: "Comeback Kid",
    icon: require('@/assets/images/1375106.png'),
    isDone: true,
    xpUser: 50,
    xpForAchievement: 50,
    xpForAchievementReward: 100
  }
];

export const profileData: Profil = {
  name: "MasterMind776",
  profilePic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjtHioeP3798yMa6QIJsA3piLZlDdOMuA17Q&s",
  xp: 44,
  level: 43,
  id: 42
}