import { NavbarSaudagarData, NavbarUserData } from "../data/navbar";
import { NavbarType } from "../types/navbar";
import { ProfileAccount } from "../types/user";

export const navbarCurrent = (
  currentAccount: null | ProfileAccount,
): NavbarType[] => {
  if (currentAccount && currentAccount.role.toLowerCase() === "saudagar") {
    return Array.isArray(NavbarSaudagarData) ? NavbarSaudagarData : [];
  }
  return Array.isArray(NavbarUserData) ? NavbarUserData : [];
};
