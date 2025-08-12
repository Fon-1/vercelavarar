"use client";

import type { ReactNode } from "react";
import React, { useCallback, useMemo, useState } from "react";
import { MenuContext } from "./MenuContextDefinition";

type MenuProviderProps = {
  children: ReactNode;
};

export const MenuProvider = ({ children }: MenuProviderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(!isMenuOpen);
  }, [isMenuOpen]);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      isMenuOpen,
      setIsMenuOpen,
      toggleMenu,
      closeMenu,
    }),
    [isMenuOpen, toggleMenu, closeMenu]
  );

  return <MenuContext value={value}>{children}</MenuContext>;
};
