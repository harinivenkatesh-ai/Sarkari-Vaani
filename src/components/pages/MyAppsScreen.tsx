import { motion } from "motion/react";
import { Star, Check, RefreshCw, Home } from "lucide-react";
import { MY_APPS, TIMELINE_STEPS } from "../../constants/screens";
import type { Screen } from "../../types/index";
import type { Scheme } from "../../types/scheme";

interface MyAppsScreenProps {
  selectedScheme: Scheme | null;
  onNavigate: (screen: Screen) => void;
}

export default function MyAppsScreen({selectedScheme, onNavigate}: MyAppsScreenProps) {
  return (
    <motion.div key="sc-myapps" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
        <h2 className="text-base md:text-lg font-bold text-[#1a2332] mb-1" style={{fontFamily:"'Poppins',sans-serif"}}>My Applications</h2>
        <p className="text-xs md:text-sm text-[#6b7a8d] mb-4 md:mb-5">Track your submitted and ongoing government applications.</p>
        <div className="space-y-3 mb-5">
          {MY_APPS.map((app,i) => (
            <div key={app.id||app.name} className={`rec-card rounded-2xl border p-3 md:p-4 flex items-center gap-3 md:gap-4 ${app.latest?"border-[#2E7D32] bg-green-50":"border-gray-200 bg-white"}`}
              style={{boxShadow:app.latest?"0 4px 16px rgba(46,125,50,0.1)":"0 1px 8px rgba(0,0,0,0.04)"}}>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  {app.latest && <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#2E7D32] text-white text-[9px] font-bold"><Star size={8} fill="white"/>Latest</span>}
                  <h3 className="text-xs md:text-sm font-bold text-[#1a2332] truncate">{i===0?(selectedScheme?.name||"Your Application"):app.name}</h3>
                </div>
                {app.id && <p className="text-[10px] font-mono text-gray-400 mb-1.5">{app.id}</p>}
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] md:text-xs font-semibold border ${app.sc}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${app.dot}`}/>{app.status}
                </span>
              </div>
              <button className={`flex-shrink-0 px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-colors ${app.bc}`}>{app.btn}</button>
            </div>
          ))}
        </div>
        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 mb-5">
          <h3 className="text-sm font-semibold text-[#1a2332] mb-3">Application Progress</h3>
          <div>{TIMELINE_STEPS.map(({label,done,active},i) => (
            <div key={label} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center flex-shrink-0 border-2 ${done?"bg-[#2E7D32] border-[#2E7D32]":active?"bg-white border-amber-400":"bg-white border-gray-300"}`}>
                  {done ? <Check size={10} className="text-white"/> : active ? <div className="w-1.5 h-1.5 rounded-full bg-amber-400" style={{animation:"blink 1.5s ease-in-out infinite"}}/> : <div className="w-1.5 h-1.5 rounded-full bg-gray-300"/>}
                </div>
                {i < TIMELINE_STEPS.length-1 && <div className={`w-0.5 h-5 my-1 ${done?"bg-[#2E7D32]":"bg-gray-200"}`}/>}
              </div>
              <div className="pb-2 pt-0.5">
                <p className={`text-xs md:text-sm font-medium ${active?"text-amber-700 font-semibold":done?"text-[#1a2332]":"text-gray-400"}`}>{label}</p>
                {active && <span className="inline-flex items-center gap-1 text-[9px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 mt-0.5">Current Step</span>}
              </div>
            </div>
          ))}</div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100 p-4 text-center">
          <p className="text-sm font-semibold text-[#1a2332] mb-1">Need help with another service?</p>
          <p className="text-xs text-gray-400 mb-3">Saarthi AI is ready to assist.</p>
          <div className="flex flex-col md:flex-row gap-2">
            <button onClick={() => onNavigate("home")} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-sm btn-primary"
              style={{background:"linear-gradient(135deg,#2E7D32,#43a047)"}}><RefreshCw size={13}/>Start New Conversation</button>
            <button onClick={() => onNavigate("home")} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors"><Home size={13}/>Go to Home Dashboard</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
