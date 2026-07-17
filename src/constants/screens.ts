export const CONV_LINES = [
  "I am from Thanjavur.",
  "I am a farmer.",
  "Heavy rain damaged my paddy crop yesterday.",
  "I don't know what government help I can get.",
];

export const CONFIRM_ROWS = [
  {emoji:"👨",field:"Occupation",value:"Farmer"                   },
  {emoji:"📍",field:"Location",  value:"Thanjavur, Tamil Nadu"    },
  {emoji:"🌾",field:"Crop",      value:"Paddy"                    },
  {emoji:"🌧", field:"Problem",   value:"Crop damaged due to heavy rain"},
  {emoji:"🌐",field:"Language",  value:"Tamil"                    },
];

export const SUBMIT_STEPS = [
  "Application Submitted",
  "Verification",
  "Department Review",
  "Benefit Approval",
  "Amount Credited",
];

export const MY_APPS = [
  {name:"",id:"APP-2026-584721",status:"Under Verification",sc:"bg-amber-50 text-amber-700 border-amber-200",dot:"bg-amber-400",btn:"View Details",bc:"border border-gray-200 text-gray-600",latest:true},
  {name:"PM Kisan Samman Nidhi",status:"Eligible",sc:"bg-green-50 text-green-700 border-green-200",dot:"bg-green-500",btn:"Apply Now",bc:"bg-[#2E7D32] text-white"},
  {name:"State Disaster Relief", status:"Draft Saved",sc:"bg-blue-50 text-blue-700 border-blue-200",dot:"bg-blue-400",btn:"Continue",bc:"border border-[#2E7D32] text-[#2E7D32]"},
];

export const TIMELINE_STEPS = [
  {label:"Application Submitted",  done:true, active:false},
  {label:"Received by Department", done:true, active:false},
  {label:"Under Verification",     done:false,active:true },
  {label:"Pending Approval",       done:false,active:false},
  {label:"Benefit Transfer",       done:false,active:false},
];

export const READY_CHIPS = [
  {emoji:"👨",label:"Farmer"},
  {emoji:"📍",label:"Thanjavur"},
  {emoji:"🌾",label:"Paddy"},
  {emoji:"🌧",label:"Heavy Rain"},
  {emoji:"🌐",label:"Tamil"},
];

export const MISSING_TL = [
  "Visit the nearest issuing authority office",
  "Carry your Aadhaar card and address proof",
  "Fill the required application form",
  "Pay applicable fees if any",
  "Collect document in 3–7 working days",
];
