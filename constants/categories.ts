import Butterfly from '@/assets/icons/Butterfly.svg';
import Circuitry from '@/assets/icons/Circuitry.svg';
import Diamond from '@/assets/icons/Diamond.svg';
import Gears from '@/assets/icons/Gears.svg';
import Hamburger from '@/assets/icons/Hamburger.svg';
import Leaf from '@/assets/icons/Leaf.svg';
import PawPrint from '@/assets/icons/PawPrint.svg';
import QuestionMark from '@/assets/icons/QuestionMark.svg';
import Shapes from '@/assets/icons/Shapes.svg';

export interface CategoryDefinition {
  key: string;
  name: string;
  colors: {
    primary: string;
    iconColor: string;
  };

  Icon: React.ComponentType<any>;
}

export const CATEGORIES = {
  standard: {
    key: "standard",
    name: "Collection",
    colors: {
      primary: "#BDCAD6",
      secondary: "#D8EAAE",
    },
    Icon: Leaf,
  },
  pflanzen: {
    key: "pflanzen",
    name: "Pflanzen",
    colors: {
      primary: "#81D244",
      secondary: "#D8EAAE",
    },
    Icon: Leaf,
  },

  tiere: {
    key: "tiere",
    name: "Tiere",
    colors: {
      primary: "#E96E35",
      secondary: "#FAD4B5",
    },
    Icon: PawPrint,
  },
  insekten: {
    key: "insekten",
    name: "Insekten",
    colors: {
      primary: "#CDFA4F",
      secondary: "#FAD4B5",
    },
    Icon: Butterfly,
  },
  nahrung: {
    key: "nahrung",
    name: "Nahrung",
    colors: {
      primary: "#DA5454",
      secondary: "#FAD4B5",
    },
    Icon: Hamburger,
  },
  technik: {
    key: "technik",
    name: "Technik",
    colors: {
      primary: "#4C65D0",
      secondary: "#FAD4B5",
    },
    Icon: Circuitry,
  },
  mechanik: {
    key: "mechanik",
    name: "Mechanik",
    colors: {
      primary: "#7B3D3E",
      secondary: "#FAD4B5",
    },
    Icon: Gears,
  },
  gestein: {
    key: "gestein",
    name: "Gestein",
    colors: {
      primary: "#E17DCD",
      secondary: "#FAD4B5",
    },
    Icon: Diamond,
  },
  unbekannt: {
    key: "unbekannt",
    name: "Unbekannt",
    colors: {
      primary: "#B1B1B1",
      secondary: "#FAD4B5",
    },
    Icon: QuestionMark,
  },
  gegenstände: {
    key: "gegenstände",
    name: "Gegenstände",
    colors: {
      primary: "#8834AC",
      secondary: "#FAD4B5",
    },
    Icon: Shapes,
  },

} as const;