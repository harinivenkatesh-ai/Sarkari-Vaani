import { AnimatePresence, motion } from "motion/react";
import {
  Volume2, Mic, Check, Square, RotateCcw, MicOff, Loader2,
  BookMarked, ArrowRight, Star, AlertCircle, Trophy, RefreshCw, Home, ListChecks,
} from "lucide-react";
import Waveform from "../ui/Waveform";
import Chip from "../ui/Chip";
import { AI_CHIPS } from "../../constants/home";
import { READY_CHIPS } from "../../constants/screens";
import type { Screen } from "../../types/index";
import type { Scheme } from "../../types/scheme";

interface VoicePanelProps {
  darkMode: boolean;
  screen: Screen;
  micActive: boolean;
  docIndex: number;
  docCount: number;
  missingDocName: string;
  selectedScheme: Scheme | null;
  matchedSchemes: Scheme[];
  onNavigate: (screen: Screen) => void;
  onHaveDoc: () => void;
  onResumeApp: () => void;
}

export default function VoicePanel({
  darkMode, screen, micActive, docIndex, docCount,
  missingDocName, selectedScheme, matchedSchemes,
  onNavigate, onHaveDoc, onResumeApp,
}: VoicePanelProps) {
  return (
    <aside className="hidden md:flex flex-col flex-shrink-0 w-64 h-full gap-3 p-4 border-l overflow-y-auto hide-scroll"
      style={{background:darkMode?"#1e293b":"#fff", borderColor:darkMode?"rgba(255,255,255,0.08)":"#f0f2f5"}}>

      {/* Read Out */}
      <div className="rounded-2xl p-3 border flex-shrink-0" style={{background:darkMode?"#0f172a":"#F8FAFC", borderColor:darkMode?"rgba(255,255,255,0.06)":"#e5e7eb"}}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-green-50 border border-green-100 flex items-center justify-center"><Volume2 size={13} className="text-[#2E7D32]"/></div>
            <span className="text-sm font-semibold text-[#1a2332]">Read Out</span>
          </div>
          <Waveform active={false}/>
        </div>
      </div>

      {/* Voice assistant panel */}
      <div className="flex-1 rounded-2xl border flex flex-col items-center justify-center gap-4 py-5 px-4 relative overflow-hidden"
        style={{background:`linear-gradient(160deg,${darkMode?"#052e16":"#f0fdf4"} 0%,${darkMode?"#14532d":"#dcfce7"} 100%)`, borderColor:darkMode?"rgba(255,255,255,0.08)":"#bbf7d0"}}>
        {/* Decorative rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-48 h-48 rounded-full border border-green-200 opacity-30" style={{animation:micActive?"processingOrb 3s ease-in-out infinite":"none"}}/>
          <div className="absolute w-36 h-36 rounded-full border border-green-300 opacity-20" style={{animation:micActive?"processingOrb 2s ease-in-out infinite":"none"}}/>
        </div>

        <p className="text-[10px] font-bold text-[#2E7D32] uppercase tracking-widest relative z-10">Voice Assistant</p>

        {/* Waveform bars */}
        <div className="flex items-center gap-[3px] relative z-10" style={{height:30}}>
          {[5,10,16,9,22,13,7,19,12,8,17,11,6,14,8].map((h,i) => (
            <div key={i} className={`rounded-full transition-colors ${micActive?"bg-[#2E7D32]":screen==="understanding"?"bg-blue-300":"bg-green-300"}`}
              style={{width:3, height:micActive?`${h}px`:screen==="understanding"?`${Math.max(3,Math.round(h*.5))}px`:"4px",
                animation:micActive?`saarthiPulse ${.5+i*.06}s ease-in-out infinite alternate`:screen==="understanding"?`processingOrb ${1+i*.08}s ease-in-out infinite alternate`:"none"}}/>
          ))}
        </div>

        {/* Mic button */}
        <button onClick={() => {if(screen==="home") onNavigate("listening");}}
          className="w-[76px] h-[76px] rounded-full flex items-center justify-center shadow-xl transition-all active:scale-95 relative z-10"
          style={{background:["understanding","confirm"].includes(screen)?"#a5d6a7":"linear-gradient(135deg,#2E7D32,#43a047)",
            animation:micActive?"fabPulse 1.5s ease-out infinite":"none",
            boxShadow:micActive?"0 0 0 0 rgba(46,125,50,0.5),0 8px 24px rgba(46,125,50,0.4)":"0 8px 24px rgba(46,125,50,0.3)",
            cursor:screen==="home"?"pointer":"default"}}>
          <Mic size={30} className="text-white" style={{opacity:["understanding","confirm"].includes(screen)?.5:1}}/>
        </button>

        {/* Status text */}
        <AnimatePresence mode="wait">
          <motion.div key={`ms-${screen}`} className="text-center relative z-10" initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-4}} transition={{duration:.22}}>
            <p className="text-sm font-bold text-[#1a2332]" style={{fontFamily:"'Poppins',sans-serif"}}>{
              screen==="home"?"Tap to Speak":screen==="listening"?"Listening...":screen==="understanding"?"Understanding...":
              screen==="confirm"?"Confirm Details":screen==="matching"?"Schemes Found!":screen==="scheme"?"Scheme Details":
              screen==="doccheck"?"Checking Docs...":screen==="missingdoc"?"Document Guide":screen==="application"?"Recording Answer":
              screen==="review"?"Ready to Submit":screen==="submitted"?"Submitted! 🎉":"How can I help?"
            }</p>
            <p className="text-xs text-gray-400 mt-0.5">{
              screen==="home"?"or type your problem":screen==="listening"?"Speak naturally in Tamil":screen==="doccheck"?`Doc ${docIndex+1} of ${docCount}`:""
            }</p>
            {micActive && <div className="flex items-center justify-center gap-1 mt-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500" style={{animation:"blink 0.8s ease-in-out infinite"}}/>
              <span className="text-[10px] text-red-500 font-semibold">Live</span>
            </div>}
          </motion.div>
        </AnimatePresence>

        {/* Action buttons */}
        <AnimatePresence mode="wait">
          {screen==="home"&&<motion.button key="b-home" className="w-full py-2 rounded-xl border border-[#2E7D32] text-[#2E7D32] text-sm font-semibold hover:bg-green-50 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}>Type Instead</motion.button>}
          {screen==="listening"&&(<motion.div key="b-listen" className="w-full grid grid-cols-3 gap-2 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}>
            <button onClick={()=>onNavigate("understanding")} className="flex flex-col items-center gap-1 py-2 rounded-xl bg-red-50 border border-red-100"><Square size={12} className="text-red-600"/><span className="text-[10px] font-semibold text-red-600">Stop</span></button>
            <button className="flex flex-col items-center gap-1 py-2 rounded-xl bg-amber-50 border border-amber-100"><RotateCcw size={12} className="text-amber-600"/><span className="text-[10px] font-semibold text-amber-600">Restart</span></button>
            <button className="flex flex-col items-center gap-1 py-2 rounded-xl bg-gray-50 border border-gray-200"><MicOff size={12} className="text-gray-500"/><span className="text-[10px] font-semibold text-gray-500">Type</span></button>
          </motion.div>)}
          {screen==="understanding"&&<motion.button key="b-proc" disabled className="w-full py-2 rounded-xl bg-gray-100 border border-gray-200 text-gray-400 text-sm font-semibold cursor-not-allowed flex items-center justify-center gap-2 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}><Loader2 size={12} className="animate-spin"/>Processing...</motion.button>}
          {screen==="confirm"&&<motion.div key="b-conf" className="w-full flex flex-col gap-2 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}><button className="w-full py-2 rounded-xl border border-[#2E7D32] text-[#2E7D32] text-sm font-semibold hover:bg-green-50 flex items-center justify-center gap-1.5"><Mic size={12}/>Speak Again</button><button className="w-full py-2 rounded-xl border border-gray-200 text-gray-500 text-sm font-semibold hover:bg-gray-50">Type Instead</button></motion.div>}
          {screen==="matching"&&<motion.div key="b-match" className="w-full flex flex-col gap-2 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}><button className="w-full py-2 rounded-xl text-white text-sm font-semibold hover:opacity-90 flex items-center justify-center gap-1.5" style={{background:"linear-gradient(135deg,#2E7D32,#43a047)"}}><Volume2 size={12}/>Explain This</button><button className="w-full py-2 rounded-xl border border-gray-200 bg-white text-gray-500 text-sm font-semibold hover:bg-gray-50 flex items-center justify-center gap-1.5"><Mic size={12}/>Ask a Question</button></motion.div>}
          {screen==="scheme"&&<motion.div key="b-scheme" className="w-full flex flex-col gap-2 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}><button className="w-full py-2 rounded-xl text-white text-sm font-semibold hover:opacity-90 flex items-center justify-center gap-1.5" style={{background:"linear-gradient(135deg,#2E7D32,#43a047)"}}><BookMarked size={12}/>Explain Scheme</button></motion.div>}
          {screen==="doccheck"&&<motion.div key="b-doc" className="w-full flex flex-col gap-2 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}><button onClick={onHaveDoc} className="w-full py-2 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-1.5" style={{background:"linear-gradient(135deg,#2E7D32,#43a047)"}}><Volume2 size={12}/>Read Question</button></motion.div>}
          {screen==="missingdoc"&&<motion.div key="b-miss" className="w-full flex flex-col gap-2 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}><button className="w-full py-2 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-1.5" style={{background:"linear-gradient(135deg,#2E7D32,#43a047)"}}><Volume2 size={12}/>Read Instructions</button><button onClick={onResumeApp} className="w-full py-2 rounded-xl border border-gray-200 bg-white text-gray-500 text-sm font-semibold hover:bg-gray-50 flex items-center justify-center gap-1.5"><ArrowRight size={12}/>Resume</button></motion.div>}
          {screen==="application"&&<motion.div key="b-app" className="w-full grid grid-cols-3 gap-2 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}>
            <button onClick={()=>onNavigate("review")} className="flex flex-col items-center gap-1 py-2 rounded-xl bg-red-50 border border-red-100"><Square size={12} className="text-red-600"/><span className="text-[10px] font-semibold text-red-600">Stop</span></button>
            <button className="flex flex-col items-center gap-1 py-2 rounded-xl bg-amber-50 border border-amber-100"><RotateCcw size={12} className="text-amber-600"/><span className="text-[10px] font-semibold text-amber-600">Restart</span></button>
            <button className="flex flex-col items-center gap-1 py-2 rounded-xl bg-gray-50 border border-gray-200"><MicOff size={12} className="text-gray-500"/><span className="text-[10px] font-semibold text-gray-500">Type</span></button>
          </motion.div>}
          {screen==="review"&&<motion.div key="b-rev" className="w-full flex flex-col gap-2 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}><button className="w-full py-2 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-1.5" style={{background:"linear-gradient(135deg,#2E7D32,#43a047)"}}><Volume2 size={12}/>Read Summary</button></motion.div>}
          {screen==="submitted"&&<motion.div key="b-sub" className="w-full flex flex-col gap-2 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}><button className="w-full py-2 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-1.5" style={{background:"linear-gradient(135deg,#2E7D32,#43a047)"}}><Volume2 size={12}/>Read Confirmation</button><button onClick={()=>onNavigate("home")} className="w-full py-2 rounded-xl border border-gray-200 bg-white text-gray-500 text-sm font-semibold hover:bg-gray-50 flex items-center justify-center gap-1.5"><Home size={12}/>Go Home</button></motion.div>}
          {screen==="myapps"&&<motion.div key="b-my" className="w-full flex flex-col gap-2 relative z-10" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}><button onClick={()=>onNavigate("home")} className="w-full py-2 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-1.5" style={{background:"linear-gradient(135deg,#2E7D32,#43a047)"}}><RefreshCw size={12}/>Start New</button><button className="w-full py-2 rounded-xl border border-gray-200 bg-white text-gray-500 text-sm font-semibold hover:bg-gray-50 flex items-center justify-center gap-1.5"><Volume2 size={12}/>Read Status</button></motion.div>}
        </AnimatePresence>
      </div>

      {/* Context cards */}
      <AnimatePresence mode="wait">
        {screen==="home"&&<motion.div key="cc-home" className="rounded-2xl p-3 border flex-shrink-0" style={{background:darkMode?"#0f172a":"#F8FAFC",borderColor:darkMode?"rgba(255,255,255,0.06)":"#e5e7eb"}} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Quick Start</p>
          <div className="space-y-1.5">
            {AI_CHIPS.slice(0,4).map(({e,t})=>(<button key={t} onClick={()=>onNavigate("listening")} className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white border border-gray-100 text-left hover:border-[#2E7D32] hover:bg-green-50 transition-all shadow-sm chip-btn"><span className="text-sm">{e}</span><span className="text-[11px] font-medium text-[#1a2332] leading-tight">{t}</span></button>))}
          </div>
        </motion.div>}
        {screen==="listening"&&<motion.div key="cc-listen" className="rounded-2xl p-3 border flex-shrink-0" style={{background:darkMode?"#0f172a":"#F8FAFC",borderColor:darkMode?"rgba(255,255,255,0.06)":"#e5e7eb"}} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Detected Info</p>
          <div className="flex flex-wrap gap-1.5">{READY_CHIPS.map(c=><Chip key={c.label} {...c}/>)}</div>
        </motion.div>}
        {screen==="understanding"&&<motion.div key="cc-under" className="rounded-2xl p-3 border flex-shrink-0" style={{background:darkMode?"#0f172a":"#F8FAFC",borderColor:darkMode?"rgba(255,255,255,0.06)":"#e5e7eb"}} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">AI Findings</p>
          <div className="flex flex-wrap gap-1.5">{READY_CHIPS.map(c=><Chip key={c.label} {...c}/>)}</div>
        </motion.div>}
        {screen==="confirm"&&<motion.div key="cc-conf" className="bg-amber-50 rounded-2xl p-3 border border-amber-100 flex-shrink-0" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <div className="flex items-center gap-2 mb-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"/><p className="text-[10px] font-bold text-amber-700 uppercase tracking-widest">Awaiting</p></div>
          <div className="flex flex-wrap gap-1.5">{READY_CHIPS.map(c=><Chip key={c.label} {...c}/>)}</div>
        </motion.div>}
        {screen==="matching"&&<motion.div key="cc-match" className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-3 border border-green-200 flex-shrink-0" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <div className="flex items-center gap-1 mb-2"><Star size={10} className="text-amber-500" fill="#f59e0b"/><p className="text-[10px] font-bold text-[#2E7D32] uppercase tracking-widest">Top Pick</p></div>
          <div className="bg-white rounded-xl p-2.5 border border-green-100">
            <p className="text-xs font-bold text-[#1a2332] mb-1">🌾 {matchedSchemes[0]?.name??"—"}</p>
            <span className="px-2 py-0.5 rounded-full text-white text-[10px] font-bold" style={{background:"linear-gradient(135deg,#2E7D32,#43a047)"}}>Top Match</span>
            <p className="text-[10px] text-gray-400 mt-1.5">Benefit</p>
            <p className="text-sm font-bold text-[#2E7D32] truncate">{matchedSchemes[0]?.benefit_text??"—"}</p>
          </div>
        </motion.div>}
        {screen==="scheme"&&<motion.div key="cc-scheme" className="bg-green-50 rounded-2xl p-3 border border-green-200 flex-shrink-0" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <p className="text-[10px] font-bold text-[#2E7D32] uppercase tracking-widest mb-2">Scheme Ready</p>
          <div className="space-y-1.5">
            {[selectedScheme?.benefit_text??"Benefit available","Eligible","Top Match"].map(t=><div key={t} className="flex items-center gap-1.5 text-[11px] text-green-700"><Check size={10} className="text-[#2E7D32]"/><span className="truncate">{t}</span></div>)}
          </div>
        </motion.div>}
        {screen==="doccheck"&&<motion.div key="cc-doc" className="bg-blue-50 rounded-2xl p-3 border border-blue-200 flex-shrink-0" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2">Doc Check</p>
          <div className="w-full h-1.5 bg-blue-200 rounded-full mb-2 overflow-hidden"><div className="h-full bg-[#2E7D32] rounded-full transition-all" style={{width:`${(docIndex/docCount)*100}%`}}/></div>
          <p className="text-[11px] text-center text-blue-700 font-medium">{docIndex} of {docCount} verified</p>
        </motion.div>}
        {screen==="missingdoc"&&<motion.div key="cc-miss" className="bg-orange-50 rounded-2xl p-3 border border-orange-200 flex-shrink-0" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <div className="flex items-center gap-2 mb-2"><AlertCircle size={12} className="text-orange-500"/><p className="text-[10px] font-bold text-orange-700 uppercase tracking-widest">Missing</p></div>
          <p className="text-xs font-bold text-[#1a2332] mb-0.5 truncate">{missingDocName||"Document"}</p>
          <p className="text-[11px] text-orange-600">Nearest office · 3–7 days</p>
        </motion.div>}
        {screen==="application"&&<motion.div key="cc-app" className="rounded-2xl p-3 border flex-shrink-0" style={{background:darkMode?"#0f172a":"#F8FAFC",borderColor:darkMode?"rgba(255,255,255,0.06)":"#e5e7eb"}} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Progress</p>
          <div className="flex items-center gap-2 mb-1.5"><div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{width:"25%",background:"linear-gradient(90deg,#2E7D32,#43a047)"}}/></div><span className="text-[11px] font-bold text-[#2E7D32]">25%</span></div>
          <p className="text-[11px] text-gray-400 text-center">2 of 8 answered</p>
        </motion.div>}
        {screen==="review"&&<motion.div key="cc-rev" className="bg-green-50 rounded-2xl p-3 border border-green-200 flex-shrink-0" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <p className="text-[10px] font-bold text-[#2E7D32] uppercase tracking-widest mb-2">Ready</p>
          <div className="space-y-1">{["Applicant details","Scheme selected","Docs verified"].map(t=><div key={t} className="flex items-center gap-1.5 text-[11px] text-green-700"><Check size={10} className="text-[#2E7D32]"/>{t}</div>)}</div>
        </motion.div>}
        {screen==="submitted"&&<motion.div key="cc-sub" className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-3 border border-green-200 flex-shrink-0" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <div className="flex items-center gap-1.5 mb-2"><Trophy size={11} className="text-amber-500"/><p className="text-[10px] font-bold text-[#2E7D32] uppercase tracking-widest">Submitted</p></div>
          <p className="text-[10px] font-mono text-gray-500 text-center bg-white rounded-lg px-2 py-1 border border-gray-100">APP-2026-584721</p>
        </motion.div>}
        {screen==="myapps"&&<motion.div key="cc-my" className="rounded-2xl p-3 border flex-shrink-0" style={{background:darkMode?"#0f172a":"#F8FAFC",borderColor:darkMode?"rgba(255,255,255,0.06)":"#e5e7eb"}} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.22}}>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Status</p>
          {[{t:"Application Submitted",ok:true},{t:"Under Verification",ok:false}].map(({t,ok})=>(
            <div key={t} className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border mb-1.5 ${ok?"bg-white border-gray-100":"bg-amber-50 border-amber-200"}`}>
              {ok?<Check size={10} className="text-[#2E7D32] flex-shrink-0"/>:<div className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" style={{animation:"blink 1.5s ease-in-out infinite"}}/>}
              <span className={`text-[11px] font-medium ${ok?"text-[#1a2332]":"text-amber-700"}`}>{t}</span>
            </div>
          ))}
        </motion.div>}
      </AnimatePresence>
    </aside>
  );
}
