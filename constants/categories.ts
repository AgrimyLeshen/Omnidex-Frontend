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
      secondary: "#f6ffe1",
    },
    Icon: Leaf,
  },
  pflanzen: {
    key: "pflanzen",
    name: "Pflanzen",
    colors: {
      primary: "#81D244",
      secondary: "#d6ee4e",
    },
    Icon: Leaf,
  },

  tiere: {
    key: "tiere",
    name: "Tiere",
    colors: {
      primary: "#E96E35",
      secondary: "#ffc562",
    },
    Icon: PawPrint,
  },
  insekten: {
    key: "insekten",
    name: "Insekten",
    colors: {
      primary: "#d1ff52",
      secondary: "#ffd5b2",
    },
    Icon: Butterfly,
  },
  nahrung: {
    key: "nahrung",
    name: "Nahrung",
    colors: {
      primary: "#c73d3d",
      secondary: "#ffb36c",
    },
    Icon: Hamburger,
  },
  technik: {
    key: "technik",
    name: "Technik",
    colors: {
      primary: "#4C65D0",
      secondary: "#9affdd",
    },
    Icon: Circuitry,
  },
  mechanik: {
    key: "mechanik",
    name: "Mechanik",
    colors: {
      primary: "#7B3D3E",
      secondary: "#e07c7b",
    },
    Icon: Gears,
  },
  gestein: {
    key: "gestein",
    name: "Gestein",
    colors: {
      primary: "#E17DCD",
      secondary: "#fdd8ad",
    },
    Icon: Diamond,
  },
  unbekannt: {
    key: "unbekannt",
    name: "Unbekannt",
    colors: {
      primary: "#B1B1B1",
      secondary: "#ede8ff",
    },
    Icon: QuestionMark,
  },
  gegenstände: {
    key: "gegenstände",
    name: "Gegenstände",
    colors: {
      primary: "#8834AC",
      secondary: "#ffa0e9",
    },
    Icon: Shapes,
  },

} as const;