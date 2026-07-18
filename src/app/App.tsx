import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bell, AlertCircle, CheckCircle2, ShieldCheck, Award } from "lucide-react";

import { useUIState } from "../hooks/useUIState";
import { useAppState } from "../hooks/useAppState";

import { NAV_ITEMS } from "../constants/navigation";
import { MOB_STATUS } from "../constants/workflow";
import { FAB_ACTIONS } from "../constants/home";

import GlobalStyles from "../components/layout/GlobalStyles";
import MobileTopBar from "../components/layout/MobileTopBar";
import MobileDrawer from "../components/layout/MobileDrawer";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import VoicePanel from "../components/layout/VoicePanel";
import FloatingFAB from "../components/layout/FloatingFAB";
import WorkflowCard from "../components/workflow/WorkflowCard";
import MobileProgress from "../components/workflow/MobileProgress";
import Dots from "../components/ui/Dots";

import HomeScreen from "../components/pages/HomeScreen";
import ListeningScreen from "../components/pages/ListeningScreen";
import UnderstandingScreen from "../components/pages/UnderstandingScreen";
import ConfirmScreen from "../components/pages/ConfirmScreen";
import MatchingScreen from "../components/pages/MatchingScreen";
import SchemeScreen from "../components/pages/SchemeScreen";
import DocCheckScreen from "../components/pages/DocCheckScreen";
import MissingDocScreen from "../components/pages/MissingDocScreen";
import ApplicationScreen from "../components/pages/ApplicationScreen";
import ReviewScreen from "../components/pages/ReviewScreen";
import SubmittedScreen from "../components/pages/SubmittedScreen";
import MyAppsScreen from "../components/pages/MyAppsScreen";

import type { Screen } from "../types/index";
import { FileCheck, ListChecks, Trophy } from "lucide-react";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const ui = useUIState();

  const closeUI = () => {
    setDrawerOpen(false);
    ui.setFabOpen(false);
    ui.setProfileOpen(false);
    ui.setNotifOpen(false);
  };

  const appState = useAppState(closeUI);

  const {
    screen, docIndex, docCount, missingDocName, matchedSchemes,
    selectedScheme, setSelectedScheme, greeting, micActive,
    curDocName, reviewRows, reviewDocs,
    go, haveDoc, dontHaveDoc, resumeApp,
  } = appState;

  const SN: Record<Screen, React.ReactNode> = {
    home:       <div className="flex items-center gap-2 bg-green-50 rounded-xl px-3 py-2 border border-green-100"><div className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] animate-pulse"/><p className="text-xs text-[#2E7D32]">Matching your query with relevant schemes.</p></div>,
    listening:  <div className="flex items-center gap-2 bg-green-50 rounded-xl px-3 py-2 border border-green-100"><div className="w-2 h-2 rounded-full bg-[#2E7D32] flex-shrink-0" style={{animation:"blink 1.2s ease-in-out infinite"}}/><p className="text-xs font-semibold text-[#2E7D32]">🎤 Listening — speak naturally in your language.</p></div>,
    understanding:<div className="flex items-center gap-2 bg-blue-50 rounded-xl px-3 py-2 border border-blue-100"><Dots/><p className="text-xs font-semibold text-blue-700">Understanding your request…</p></div>,
    confirm:    <div className="flex items-center gap-2 bg-amber-50 rounded-xl px-3 py-2 border border-amber-100"><div className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" style={{animation:"blink 1.5s ease-in-out infinite"}}/><p className="text-xs font-semibold text-amber-700">Confirm your details before we search for schemes.</p></div>,
    matching:   <div className="flex items-center gap-2 bg-green-50 rounded-xl px-3 py-2 border border-green-100"><CheckCircle2 size={14} className="text-[#2E7D32] flex-shrink-0"/><p className="text-xs font-semibold text-[#2E7D32]">{matchedSchemes.length} government scheme{matchedSchemes.length!==1?"s":""} found for your situation.</p></div>,
    scheme:     <div className="flex items-center gap-2 bg-green-50 rounded-xl px-3 py-2 border border-green-100"><FileCheck size={14} className="text-[#2E7D32] flex-shrink-0"/><p className="text-xs font-semibold text-[#2E7D32]">Reviewing scheme details and eligibility.</p></div>,
    doccheck:   <div className="flex items-center gap-2 bg-blue-50 rounded-xl px-3 py-2 border border-blue-100"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" style={{animation:"blink 1.2s ease-in-out infinite"}}/><p className="text-xs font-semibold text-blue-700">Checking document {docIndex+1} of {docCount}…</p></div>,
    missingdoc: <div className="flex items-center gap-2 bg-orange-50 rounded-xl px-3 py-2 border border-orange-100"><AlertCircle size={14} className="text-orange-500 flex-shrink-0"/><p className="text-xs font-semibold text-orange-700">Guiding you to obtain the missing document.</p></div>,
    application:<div className="flex items-center gap-2 bg-green-50 rounded-xl px-3 py-2 border border-green-100"><div className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] flex-shrink-0" style={{animation:"blink 1.2s ease-in-out infinite"}}/><p className="text-xs font-semibold text-[#2E7D32]">Recording your answers — Saarthi AI fills the form.</p></div>,
    review:     <div className="flex items-center gap-2 bg-blue-50 rounded-xl px-3 py-2 border border-blue-100"><CheckCircle2 size={14} className="text-blue-600 flex-shrink-0"/><p className="text-xs font-semibold text-blue-700">Review all details before submitting.</p></div>,
    submitted:  <div className="flex items-center gap-2 bg-green-50 rounded-xl px-3 py-2 border border-green-100"><Trophy size={14} className="text-amber-500 flex-shrink-0"/><p className="text-xs font-semibold text-[#2E7D32]">Application submitted successfully!</p></div>,
    myapps:     <div className="flex items-center gap-2 bg-green-50 rounded-xl px-3 py-2 border border-green-100"><ListChecks size={14} className="text-[#2E7D32] flex-shrink-0"/><p className="text-xs font-semibold text-[#2E7D32]">Tracking your applications and next steps.</p></div>,
  };

  const NOTIFS = [
    {icon:CheckCircle2, color:"text-green-600", bg:"bg-green-50",  title:"Application Approved",  desc:"PM Kisan – ₹6,000 credited",          time:"2h ago",    unread:true },
    {icon:Bell,         color:"text-blue-600",  bg:"bg-blue-50",   title:"New Scheme Available",   desc:"TN Farmer Relief 2026 launched",       time:"Yesterday", unread:true },
    {icon:AlertCircle,  color:"text-amber-600", bg:"bg-amber-50",  title:"Document Pending",       desc:"Upload Income Certificate",            time:"3 days ago", unread:false},
  ];

  return (
    <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden select-none"
      style={{fontFamily:"'Inter','Plus Jakarta Sans','Noto Sans',sans-serif", background:ui.darkMode?"#0f172a":"#F8FAFC", transition:"background 0.3s"}}>

      <GlobalStyles/>

      <MobileTopBar
        darkMode={ui.darkMode}
        screen={screen}
        micActive={micActive}
        MOB_STATUS={MOB_STATUS}
        onOpenDrawer={() => setDrawerOpen(true)}
        onMicClick={() => {if(screen==="home") go("listening");}}
      />

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        NAV_ITEMS={NAV_ITEMS}
        currentScreen={screen}
        onNavigate={go}
      />

      <Sidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        darkMode={ui.darkMode}
        onDarkModeToggle={() => ui.setDarkMode(!ui.darkMode)}
        NAV_ITEMS={NAV_ITEMS}
        currentScreen={screen}
        onNavigate={go}
      />

      {/* Main content */}
      <main className="flex-1 min-w-0 h-full overflow-y-auto mid-scroll flex flex-col">

        <Header
          darkMode={ui.darkMode}
          screen={screen}
          micActive={micActive}
          greeting={greeting}
          searchFocused={ui.searchFocused}
          setSearchFocused={ui.setSearchFocused}
          notifOpen={ui.notifOpen}
          setNotifOpen={ui.setNotifOpen}
          profileOpen={ui.profileOpen}
          setProfileOpen={ui.setProfileOpen}
          NOTIFS={NOTIFS}
          onMicClick={() => {if(screen==="home") go("listening");}}
          onNavigate={go}
        />

        {/* Page content */}
        <div className="flex-1 overflow-y-auto mid-scroll px-4 md:px-6 py-4 md:py-5 space-y-4">

          {/* Mobile greeting */}
          <div className="md:hidden flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold" style={{color:ui.darkMode?"#f1f5f9":"#1a2332",fontFamily:"'Poppins',sans-serif"}}>
                {greeting.emoji} {greeting.text}, Ramesh!
              </h1>
              <p className="text-xs mt-0.5" style={{color:ui.darkMode?"#94a3b8":"#6b7a8d"}}>Let me find the best support for you.</p>
            </div>
          </div>

          {/* Desktop greeting */}
          <div className="hidden md:flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold" style={{color:ui.darkMode?"#f1f5f9":"#1a2332",fontFamily:"'Poppins',sans-serif"}}>
                {greeting.emoji} {greeting.text}, Ramesh! 👋
              </h1>
              <p className="text-sm mt-0.5" style={{color:ui.darkMode?"#94a3b8":"#6b7a8d"}}>Let me find the best government support for you today.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-green-50 border border-green-100">
                <ShieldCheck size={13} className="text-[#2E7D32]"/>
                <span className="text-xs font-semibold text-[#2E7D32]">End-to-End Encrypted</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-100">
                <Award size={13} className="text-blue-600"/>
                <span className="text-xs font-semibold text-blue-600">Digital India</span>
              </div>
            </div>
          </div>

          {/* Workflow card */}
          <AnimatePresence mode="wait">
            <motion.div key={`wf-${screen}`} className="space-y-4" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.25}}>
              <WorkflowCard screen={screen} statusNode={SN[screen]}/>
              <MobileProgress screen={screen}/>
            </motion.div>
          </AnimatePresence>

          {/* Screen content */}
          <AnimatePresence mode="wait">
            {screen==="home" && <HomeScreen key="sc-home" greeting={greeting} darkMode={ui.darkMode} onNavigate={go}/>}
            {screen==="listening" && <ListeningScreen key="sc-listening" onNavigate={go}/>}
            {screen==="understanding" && <UnderstandingScreen key="sc-understanding" onNavigate={go}/>}
            {screen==="confirm" && <ConfirmScreen key="sc-confirm" onNavigate={go}/>}
            {screen==="matching" && <MatchingScreen key="sc-matching" matchedSchemes={matchedSchemes} onSelectScheme={setSelectedScheme} onNavigate={go}/>}
            {screen==="scheme" && <SchemeScreen key="sc-scheme" selectedScheme={selectedScheme} onNavigate={go}/>}
            {screen==="doccheck" && <DocCheckScreen key="sc-doccheck" docIndex={docIndex} docCount={docCount} curDocName={curDocName} selectedScheme={selectedScheme} onHaveDoc={haveDoc} onDontHaveDoc={dontHaveDoc}/>}
            {screen==="missingdoc" && <MissingDocScreen key="sc-missingdoc" missingDocName={missingDocName} selectedScheme={selectedScheme} onResumeApp={resumeApp}/>}
            {screen==="application" && <ApplicationScreen key="sc-application" onNavigate={go}/>}
            {screen==="review" && <ReviewScreen key="sc-review" reviewRows={reviewRows} reviewDocs={reviewDocs} selectedScheme={selectedScheme} onNavigate={go}/>}
            {screen==="submitted" && <SubmittedScreen key="sc-submitted" selectedScheme={selectedScheme} onNavigate={go}/>}
            {screen==="myapps" && <MyAppsScreen key="sc-myapps" selectedScheme={selectedScheme} onNavigate={go}/>}
          </AnimatePresence>
        </div>
      </main>

      <VoicePanel
        darkMode={ui.darkMode}
        screen={screen}
        micActive={micActive}
        docIndex={docIndex}
        docCount={docCount}
        missingDocName={missingDocName}
        selectedScheme={selectedScheme}
        matchedSchemes={matchedSchemes}
        onNavigate={go}
        onHaveDoc={haveDoc}
        onResumeApp={resumeApp}
      />

      <FloatingFAB
        open={ui.fabOpen}
        onToggle={() => ui.setFabOpen(!ui.fabOpen)}
        FAB_ACTIONS={FAB_ACTIONS}
        onNavigate={go}
      />

    </div>
  );
}
