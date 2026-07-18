import { useState, useEffect } from "react";
import type { Screen } from "../types/index";
import type { Scheme } from "../types/scheme";
import { matchSchemes } from "../services/schemes";
import { normalizeDocs, schemeKeyPoints } from "../utils/scheme";
import { getGreeting } from "../utils/greeting";

export function useAppState(
  closeUI: () => void
) {
  const [screen, setScreen] = useState<Screen>("home");
  const [docIndex, setDocIndex] = useState(0);
  const [missingDocName, setMissingDocName] = useState("");
  const [docResults, setDocResults] = useState<Record<string, boolean>>({});
  const [matchedSchemes, setMatchedSchemes] = useState<Scheme[]>([]);
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

  useEffect(() => {
    async function loadSchemes() {
      try {
        const data = await matchSchemes("farmer");
        setMatchedSchemes(data);
      } catch (err) {
        console.error(err);
      }
    }
    loadSchemes();
  }, []);

  const schemeDocs = normalizeDocs(selectedScheme?.required_documents);
  const docCount = schemeDocs.length || 1;
  const greeting = getGreeting();
  const micActive = screen === "listening" || screen === "application" || screen === "doccheck";
  const curDocName = schemeDocs[Math.min(docIndex, docCount - 1)] ?? "Document";

  const reviewRows = [
    {label:"Applicant",        value:"Ramesh Kumar"                   },
    {label:"Occupation",       value:"Farmer"                         },
    {label:"Location",         value:"Thanjavur"                      },
    {label:"Selected Scheme",  value:selectedScheme?.name ?? "N/A"    },
    {label:"Problem",          value:"Crop Damage due to Heavy Rain"  },
    {label:"Est. Benefit",     value:selectedScheme?.benefit_text ?? "N/A"},
  ];

  const reviewDocs = schemeDocs.length > 0
    ? schemeDocs.map(doc => ({label:doc, ok:docResults[doc] !== false, note:docResults[doc] === false ? "Upload later" : undefined}))
    : [{label:"Aadhaar Card",ok:true},{label:"Bank Passbook",ok:true},{label:"Land Record",ok:true},{label:"Income Certificate",ok:false,note:"Upload later"}];

  function go(s: Screen) {
    if (s === "doccheck" && screen === "scheme") { setDocIndex(0); setDocResults({}); }
    closeUI();
    setScreen(s);
  }

  function haveDoc() {
    const docName = schemeDocs[docIndex] ?? "Document";
    setDocResults(r => ({...r, [docName]:true}));
    const next = docIndex + 1;
    if (next >= docCount) setScreen("application"); else setDocIndex(next);
  }

  function dontHaveDoc() {
    const docName = schemeDocs[docIndex] ?? "Document";
    setDocResults(r => ({...r, [docName]:false}));
    setMissingDocName(docName);
    setScreen("missingdoc");
  }

  function resumeApp() {
    const next = docIndex + 1;
    if (next >= docCount) { setScreen("application"); } else { setDocIndex(next); setScreen("doccheck"); }
  }

  return {
    screen, setScreen,
    docIndex, setDocIndex,
    missingDocName, setMissingDocName,
    docResults, setDocResults,
    matchedSchemes, setMatchedSchemes,
    selectedScheme, setSelectedScheme,
    schemeDocs, docCount, greeting, micActive, curDocName,
    reviewRows, reviewDocs,
    go, haveDoc, dontHaveDoc, resumeApp,
    schemeKeyPoints,
  };
}
