import { IconTypes } from "solid-icons";

export  type NavbarType  = { 
  id : string 
  pathName : string ; 
  icon : IconTypes;  
label: string; 
  // rekursif 
  subMenu? : NavbarType[]; 
}
