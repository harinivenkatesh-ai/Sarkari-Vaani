import type { Scheme } from "../types/scheme";
import { supabase } from "../lib/supabase";

const MOCK_SCHEMES: Scheme[] = [
  {
    id: "pmfby",
    name: "PM Fasal Bima Yojana",
    description: "Crop insurance to protect farmers from natural disasters, pests, and diseases.",
    category: "farmer",
    benefit_text: "₹18,000 Estimated Benefit",
    eligibility_criteria: {
      "Occupation": "Land-owning or tenant farmer",
      "Crops Covered": "Paddy, wheat, oilseeds, and other kharif/rabi crops",
      "Condition": "Active crop loss due to natural calamity",
    },
    required_documents: ["Aadhaar Card", "Bank Passbook", "Land Ownership Proof", "Crop Damage Photos"],
    state: null,
    source_url: "https://pmfby.gov.in",
    portal_url: "https://pmfby.gov.in",
    helpline: "1800-180-1551",
    application_deadline: "15–30 Days",
  },
  {
    id: "pmk",
    name: "PM Kisan Samman Nidhi",
    description: "Direct income support of ₹6,000 per year to small and marginal farmers.",
    category: "farmer",
    benefit_text: "₹6,000 per year",
    eligibility_criteria: {
      "Landholding": "Up to 2 hectares",
      "Occupation": "Small and marginal farmer",
    },
    required_documents: ["Aadhaar Card", "Bank Passbook", "Land Records"],
    state: null,
    source_url: "https://pmkisan.gov.in",
    portal_url: "https://pmkisan.gov.in",
    helpline: "155261",
    application_deadline: "7–15 Days",
  },
  {
    id: "sdrf",
    name: "State Disaster Relief Fund",
    description: "Financial assistance to farmers affected by natural disasters like floods, drought, and cyclones.",
    category: "farmer",
    benefit_text: "₹5,000 – ₹20,000",
    eligibility_criteria: {
      "Trigger": "Declared natural disaster in district",
      "Crop Loss": "More than 33% crop damage",
    },
    required_documents: ["Aadhaar Card", "Land Records", "Crop Damage Certificate"],
    state: null,
    source_url: "https://ndma.gov.in",
    portal_url: null,
    helpline: "1070",
    application_deadline: "30–45 Days",
  },
];

export async function getAllSchemes(): Promise<Scheme[]> {
  if (!supabase) return MOCK_SCHEMES;
  const { data, error } = await supabase.from("schemes").select("*").order("name");
  if (error) {
    console.warn("[schemes] getAllSchemes failed, using mock data:", error.message);
    return MOCK_SCHEMES;
  }
  return data && data.length > 0 ? data : MOCK_SCHEMES;
}

export async function getSchemesByCategory(category: string): Promise<Scheme[]> {
  const fallback = MOCK_SCHEMES.filter(s => s.category === category);
  if (!supabase) return fallback;
  const { data, error } = await supabase.from("schemes").select("*").eq("category", category).order("name");
  if (error) {
    console.warn("[schemes] getSchemesByCategory failed, using mock data:", error.message);
    return fallback;
  }
  return data && data.length > 0 ? data : fallback;
}

export async function matchSchemes(category: string): Promise<Scheme[]> {
  const fallback = MOCK_SCHEMES.filter(s => s.category === category);
  if (!supabase) return fallback;
  const { data, error } = await supabase.from("schemes").select("*").eq("category", category);
  if (error) {
    console.warn("[schemes] matchSchemes failed, using mock data:", error.message);
    return fallback;
  }
  return data && data.length > 0 ? data : fallback;
}
