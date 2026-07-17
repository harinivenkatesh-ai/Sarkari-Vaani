import {
  Home, FileText, BookOpen, FolderOpen, Bell, User, Settings,
  HelpCircle, LogOut, Bookmark, Target,
} from "lucide-react";

export const NAV_ITEMS = [
  {icon:Home,        label:"Home",            active:true  },
  {icon:FileText,    label:"My Applications"               },
  {icon:BookOpen,    label:"Schemes"                       },
  {icon:FolderOpen,  label:"Documents"                     },
  {icon:Bell,        label:"Notifications",   badge:3      },
  {icon:Bookmark,    label:"Saved Schemes",   badge:7      },
  {icon:Target,      label:"Eligibility Check"             },
  {icon:User,        label:"Profile"                       },
  {icon:Settings,    label:"Settings"                      },
  {icon:HelpCircle,  label:"Help & Support"                },
  {icon:LogOut,      label:"Logout"                        },
];
