import {
  Wheat, GraduationCap, Building2, Heart, Users, Briefcase, Baby, Zap, MoreHorizontal,
  Target, FileText, CheckCircle2, Bookmark,
  Mic, MessageSquare, FolderOpen, Phone,
} from "lucide-react";

export const CATS = [
  {icon:Wheat,          label:"Agriculture", color:"text-amber-700",  bg:"bg-amber-50",   border:"border-amber-200",  count:124, grad:"from-amber-400 to-orange-400"  },
  {icon:GraduationCap,  label:"Education",   color:"text-blue-700",   bg:"bg-blue-50",    border:"border-blue-200",   count:87,  grad:"from-blue-500 to-indigo-400"   },
  {icon:Building2,      label:"Housing",     color:"text-orange-700", bg:"bg-orange-50",  border:"border-orange-200", count:53,  grad:"from-orange-400 to-red-400"    },
  {icon:Heart,          label:"Health",      color:"text-red-700",    bg:"bg-red-50",     border:"border-red-200",    count:64,  grad:"from-red-400 to-pink-400"      },
  {icon:Users,          label:"Women",       color:"text-pink-700",   bg:"bg-pink-50",    border:"border-pink-200",   count:41,  grad:"from-pink-400 to-rose-400"     },
  {icon:Briefcase,      label:"Employment",  color:"text-indigo-700", bg:"bg-indigo-50",  border:"border-indigo-200", count:72,  grad:"from-indigo-500 to-purple-500" },
  {icon:Baby,           label:"Children",    color:"text-purple-700", bg:"bg-purple-50",  border:"border-purple-200", count:38,  grad:"from-purple-400 to-violet-400" },
  {icon:Zap,            label:"Utility",     color:"text-yellow-700", bg:"bg-yellow-50",  border:"border-yellow-200", count:29,  grad:"from-yellow-400 to-amber-300"  },
  {icon:MoreHorizontal, label:"More",        color:"text-gray-600",   bg:"bg-gray-50",    border:"border-gray-200",   count:200, grad:"from-gray-400 to-gray-500"     },
];

export const STATS = [
  {label:"Eligible Schemes", value:"12", sub:"+3 new",      icon:Target,      color:"text-green-600",  bg:"bg-green-50",   border:"border-green-100" },
  {label:"Applied",          value:"3",  sub:"This year",   icon:FileText,    color:"text-blue-600",   bg:"bg-blue-50",    border:"border-blue-100"  },
  {label:"Approved",         value:"1",  sub:"₹6,000 rcvd", icon:CheckCircle2,color:"text-emerald-600",bg:"bg-emerald-50", border:"border-emerald-100"},
  {label:"Saved",            value:"7",  sub:"View all →",  icon:Bookmark,    color:"text-purple-600", bg:"bg-purple-50",  border:"border-purple-100" },
];

export const RECOMMENDED = [
  {name:"PM Kisan Samman Nidhi", match:97, benefit:"₹6,000/year",  tag:"Central", desc:"Based on your farmer profile",     bookmarked:true },
  {name:"PMFBY Crop Insurance",  match:94, benefit:"₹18,000 est.", tag:"Central", desc:"Crop damage detected in your area", bookmarked:false},
  {name:"TN Farmer Relief Fund", match:89, benefit:"₹5,000",       tag:"State",   desc:"Location eligible – Thanjavur",    bookmarked:false},
];

export const AI_CHIPS = [
  {e:"🌾",t:"My crop was damaged by rain"},
  {e:"🎓",t:"Find scholarships for my child"},
  {e:"🏥",t:"Am I eligible for Ayushman?"},
  {e:"🏡",t:"Apply for housing subsidy"},
  {e:"🚜",t:"Farmer loan interest subsidy"},
  {e:"💡",t:"Check electricity scheme"},
];

export const FAB_ACTIONS = [
  {icon:Mic,          label:"Voice",     color:"bg-[#2E7D32]"   },
  {icon:MessageSquare,label:"Chat",      color:"bg-blue-600"    },
  {icon:FolderOpen,   label:"Docs",      color:"bg-purple-600"  },
  {icon:Phone,        label:"Help",      color:"bg-red-600"     },
];
