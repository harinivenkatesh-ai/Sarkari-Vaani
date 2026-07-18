import { useState } from "react";
import { motion } from "motion/react";
import {
  ChevronRight, TrendingUp, Sparkles, Star, Bookmark, Mic,
  ShieldCheck, Award, Users, BadgeCheck,
} from "lucide-react";
import RecentApps from "../common/RecentApps";
import { CATS, STATS, RECOMMENDED, AI_CHIPS } from "../../constants/home";
import type { Screen } from "../../types/index";

interface HomeScreenProps {
  greeting: {text: string; emoji: string};
  darkMode: boolean;
  onNavigate: (screen: Screen) => void;
}

export default function HomeScreen({greeting, darkMode, onNavigate}: HomeScreenProps) {
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>(
    () => Object.fromEntries(RECOMMENDED.map(r => [r.name, r.bookmarked]))
  );
  const toggleBookmark = (name: string) =>
    setBookmarks(b => ({...b, [name]: !b[name]}));

  return (
    <motion.div key="sc-home" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {STATS.map(({label,value,sub,icon:Icon,color,bg,border}) => (
          <div key={label} onClick={() => onNavigate(label==="Eligible Schemes" ? "matching" : "myapps")}
            className={`${bg} border ${border} rounded-2xl p-4 cursor-pointer stat-card`}
            style={{boxShadow:"0 2px 12px rgba(0,0,0,0.04)"}}>
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm"><Icon size={16} className={color}/></div>
              <TrendingUp size={12} className={color}/>
            </div>
            <div className="text-2xl font-black" style={{fontFamily:"'Poppins',sans-serif",color:"#1a2332"}}>{value}</div>
            <div className="text-xs font-semibold text-gray-600 mt-0.5">{label}</div>
            <div className={`text-[10px] ${color} font-medium mt-0.5`}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.05)"}}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-[#1a2332]">Explore by Category</h2>
            <p className="text-[11px] text-gray-400 mt-0.5">Find schemes tailored to your needs</p>
          </div>
          <button onClick={() => onNavigate("matching")} className="text-xs text-[#2E7D32] font-medium hover:underline flex items-center gap-0.5">View All<ChevronRight size={12}/></button>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9 gap-2 md:gap-2.5">
          {CATS.map(({icon:Icon,label,color,bg,border,count,grad}) => (
            <button key={label} onClick={() => onNavigate("matching")}
              className={`flex flex-col items-center gap-1.5 p-2.5 rounded-2xl border ${border} ${bg} cat-card`}
              style={{boxShadow:"0 1px 8px rgba(0,0,0,0.04)"}}>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-md`}>
                <Icon size={17} className="text-white"/>
              </div>
              <span className={`text-[10px] font-bold text-center leading-tight ${color}`}>{label}</span>
              <span className="text-[9px] text-gray-400 font-medium">{count} schemes</span>
            </button>
          ))}
        </div>
      </div>

      {/* AI Suggestion Chips */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100" style={{boxShadow:"0 2px 12px rgba(0,0,0,0.05)"}}>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-lg bg-green-50 flex items-center justify-center"><Sparkles size={13} className="text-[#2E7D32]"/></div>
          <h2 className="text-sm font-semibold text-[#1a2332]">Try asking Saarthi AI</h2>
          <span className="text-[10px] font-medium text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">Tap to start</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {AI_CHIPS.map(({e,t}) => (
            <button key={t} onClick={() => onNavigate("listening")}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 text-[11px] font-medium text-[#1a2332] chip-btn"
              style={{boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
              <span>{e}</span><span>{t}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recommended Schemes */}
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.05)"}}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-amber-50 flex items-center justify-center"><Star size={13} className="text-amber-500" fill="#f59e0b"/></div>
            <div>
              <h2 className="text-sm font-semibold text-[#1a2332]">Recommended for You</h2>
              <p className="text-[11px] text-gray-400">Based on your profile · Ramesh Kumar, Farmer, Thanjavur</p>
            </div>
          </div>
          <button onClick={() => onNavigate("matching")} className="text-xs text-[#2E7D32] font-medium hover:underline flex items-center gap-0.5">See All<ChevronRight size={12}/></button>
        </div>
        <div className="space-y-3">
          {RECOMMENDED.map((r,i) => (
            <div key={r.name} className={`rec-card rounded-2xl border p-4 flex items-center gap-4 ${i===0?"border-[#2E7D32] bg-gradient-to-br from-green-50 to-emerald-50":"border-gray-200 bg-white"}`}
              style={{boxShadow:i===0?"0 4px 16px rgba(46,125,50,0.1)":"0 1px 8px rgba(0,0,0,0.04)"}}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 text-xl shadow-sm ${i===0?"bg-[#2E7D32]":"bg-gray-100"}`}>
                {i===0?"🌾":i===1?"🌱":"🏛️"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="text-sm font-bold text-[#1a2332] truncate">{r.name}</h3>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 ${r.tag==="Central"?"bg-blue-50 text-blue-600 border border-blue-200":"bg-purple-50 text-purple-600 border border-purple-200"}`}>{r.tag}</span>
                </div>
                <p className="text-[11px] text-gray-500 mb-1.5">{r.desc}</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <div className="h-1.5 w-16 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#2E7D32] to-emerald-400 rounded-full" style={{width:`${r.match}%`}}/>
                    </div>
                    <span className="text-[10px] font-bold text-[#2E7D32]">{r.match}% match</span>
                  </div>
                  <span className="text-[11px] font-bold text-[#1a2332]">💰 {r.benefit}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0">
                <button onClick={() => onNavigate("matching")}
                  className="px-3 py-1.5 rounded-xl text-[11px] font-bold text-white btn-primary"
                  style={{background:"#2E7D32",boxShadow:"0 3px 10px rgba(46,125,50,0.3)"}}>
                  Apply →
                </button>
                <button onClick={() => toggleBookmark(r.name)}
                  className={`p-1.5 rounded-xl border flex items-center justify-center transition-colors hover:bg-gray-50 ${bookmarks[r.name]?"border-amber-200 text-amber-500":"border-gray-200 text-gray-400"}`}>
                  <Bookmark size={13} fill={bookmarks[r.name]?"#f59e0b":"none"}/>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile mic prompt */}
      <div className="md:hidden bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 border border-green-100 flex flex-col items-center gap-3">
        <p className="text-sm font-semibold text-[#1a2332]">Tap the mic to tell me your problem</p>
        <button onClick={() => onNavigate("listening")} className="w-20 h-20 rounded-full bg-[#2E7D32] flex items-center justify-center shadow-xl" style={{animation:"micRipple 2s ease-out infinite"}}>
          <Mic size={32} className="text-white"/>
        </button>
        <p className="text-xs text-gray-400">Speak in Tamil, Hindi, or English</p>
      </div>

      <RecentApps/>

      {/* Footer */}
      <div className="rounded-2xl border border-gray-100 p-4 bg-white" style={{boxShadow:"0 1px 8px rgba(0,0,0,0.04)"}}>
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
          {[
            {icon:ShieldCheck,label:"End-to-End Encrypted",color:"text-green-600"},
            {icon:Award,label:"Digital India Initiative",color:"text-blue-600"},
            {icon:Users,label:"Trusted by 1M+ Citizens",color:"text-purple-600"},
            {icon:BadgeCheck,label:"WCAG 2.1 Compliant",color:"text-amber-600"},
          ].map(({icon:Icon,label,color}) => (
            <div key={label} className="flex items-center gap-1.5">
              <Icon size={13} className={color}/>
              <span className="text-[11px] text-gray-500 font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
