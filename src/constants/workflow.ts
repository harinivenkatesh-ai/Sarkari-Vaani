import type { Screen } from "../types/index";

export const WF = [
  {icon:"🎤",label:"Listen"    },
  {icon:"🧠",label:"Understand"},
  {icon:"📍",label:"Extract"   },
  {icon:"🔍",label:"Match"     },
  {icon:"📋",label:"Docs"      },
  {icon:"📝",label:"Apply"     },
  {icon:"👁", label:"Review"   },
  {icon:"✅",label:"Submit"    },
  {icon:"📊",label:"Track"     },
];

export const SA: Record<Screen, number> = {
  home:0, listening:0, understanding:1, confirm:2, matching:3,
  scheme:4, doccheck:4, missingdoc:4, application:5, review:6, submitted:7, myapps:9,
};

export const SD: Record<Screen, number> = {
  home:-1, listening:-1, understanding:0, confirm:1, matching:2,
  scheme:3, doccheck:3, missingdoc:3, application:4, review:5, submitted:6, myapps:8,
};

export const MOB_STATUS: Record<Screen, string> = {
  home:"Ready to help", listening:"Listening...", understanding:"Understanding...",
  confirm:"Confirm details", matching:"Schemes found!", scheme:"Scheme details",
  doccheck:"Checking documents...", missingdoc:"Document guidance",
  application:"Recording answer...", review:"Ready to submit",
  submitted:"Submitted! 🎉", myapps:"How can I help?",
};
