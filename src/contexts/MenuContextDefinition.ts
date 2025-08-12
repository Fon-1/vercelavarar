import { createContext } from "react";

export type MenuContextType = {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
  toggleMenu: () => void;
  closeMenu: () => void;
};

export const MenuContext = createContext<MenuContextType | undefined>(
  undefined
);
