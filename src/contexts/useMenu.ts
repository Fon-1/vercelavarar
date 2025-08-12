import { use } from "react";
import { MenuContext } from "./MenuContextDefinition";

export const useMenu = () => {
  const context = use(MenuContext);
  if (context === undefined) {
    throw new Error("useMenu must be used within a MenuProvider");
  }
  return context;
};
