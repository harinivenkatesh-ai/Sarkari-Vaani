import {
  Home, FileText, BookOpen, FolderOpen, Bell, User, Settings,
  HelpCircle, LogOut, Bookmark, Target,
} from "lucide-react";
import type { ElementType } from "react";
import type { Screen } from "../types/index";

export interface NavItem {
  icon: ElementType;
  label: string;
  active?: boolean;
  badge?: number;
  screen?: Screen;
}

export const NAV_ITEMS: NavItem[] = [
  {icon:Home,        label:"Home",             screen:"home"    },
  {icon:FileText,    label:"My Applications",  screen:"myapps"  },
  {icon:BookOpen,    label:"Schemes",          screen:"matching"},
  {icon:FolderOpen,  label:"Documents",        screen:"myapps"  },
  {icon:Bell,        label:"Notifications",   badge:3           },
  {icon:Bookmark,    label:"Saved Schemes",   badge:7, screen:"myapps"},
  {icon:Target,      label:"Eligibility Check", screen:"matching"},
  {icon:User,        label:"Profile"                            },
  {icon:Settings,    label:"Settings"                           },
  {icon:HelpCircle,  label:"Help & Support"                     },
  {icon:LogOut,      label:"Logout"                             },
];
