import { motion } from "motion/react";
import { Star, Bot } from "lucide-react";
import RecentApps from "../common/RecentApps";
import type { Screen } from "../../types/index";
import type { Scheme } from "../../types/scheme";

interface MatchingScreenProps {
  matchedSchemes: Scheme[];
  onSelectScheme: (scheme: Scheme) => void;
  onNavigate: (screen: Screen) => void;
}

export default function MatchingScreen({matchedSchemes, onSelectScheme, onNavigate}: MatchingScreenProps) {
  return (
    <motion.div key="sc-match" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
        <h2 className="text-base md:text-lg font-bold text-[#1a2332] mb-1" style={{fontFamily:"'Poppins',sans-serif"}}>Government Schemes Found</h2>
        <p className="text-xs md:text-sm text-[#6b7a8d] mb-4 md:mb-5">Based on your situation, these schemes match best.</p>
        <div className="space-y-3">
          {matchedSchemes.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-sm">Loading schemes…</div>
          ) : matchedSchemes.map((s,idx) => (
            <div key={s.id} className={`rec-card rounded-2xl border ${idx===0?"border-[#2E7D32] bg-gradient-to-br from-green-50 to-emerald-50 p-4 md:p-6":"border-gray-200 bg-white p-3 md:p-4"}`}
              style={{boxShadow:idx===0?"0 6px 24px rgba(46,125,50,0.12)":"0 1px 8px rgba(0,0,0,0.04)"}}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1 min-w-0">
                  {idx===0 && <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#2E7D32] text-white text-[10px] font-bold mb-2 w-fit"><Star size={9} fill="white"/>Recommended by AI</span>}
                  <h3 className={`font-bold text-[#1a2332] ${idx===0?"text-base":"text-sm"}`}>{s.name}</h3>
                </div>
                <div className={`flex-shrink-0 rounded-xl text-center px-2.5 py-1.5 font-bold ${idx===0?"bg-[#2E7D32] text-white text-xl min-w-[64px]":"bg-green-50 text-[#2E7D32] text-sm min-w-[52px]"}`}>
                  {idx===0?"Top":"#"+(idx+1)}<div className={`font-normal text-[10px] ${idx===0?"text-green-200":"text-green-600"}`}>Pick</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3 md:mb-4">
                <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full border text-[10px] md:text-xs font-semibold ${idx===0?"bg-white border-green-200 text-[#2E7D32]":"bg-gray-50 border-gray-200 text-gray-700"}`}>💰 {s.benefit_text}</span>
                <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full border text-[10px] md:text-xs font-semibold ${idx===0?"bg-white border-green-200 text-[#2E7D32]":"bg-gray-50 border-gray-200 text-gray-700"}`}>🏷️ {s.category}</span>
                <span className="inline-flex items-center gap-1 px-2 md:px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] md:text-xs font-semibold">✅ Eligible</span>
              </div>
              <button onClick={() => {onSelectScheme(s); onNavigate("scheme");}} className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all btn-primary ${idx===0?"text-white":"border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                style={idx===0?{background:"linear-gradient(135deg,#2E7D32,#43a047)",boxShadow:"0 4px 12px rgba(46,125,50,0.25)"}:{}}>
                View Details{idx===0&&" →"}
              </button>
            </div>
          ))}
        </div>
        {matchedSchemes.length > 0 && (
          <div className="mt-4 flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-2xl p-3 md:p-4">
            <div className="w-7 h-7 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0"><Bot size={13} className="text-blue-600"/></div>
            <p className="text-xs md:text-sm text-blue-700 leading-relaxed italic">"I recommend applying for <strong>{matchedSchemes[0]?.name}</strong> first — it provides the highest support for crop damage caused by heavy rain."</p>
          </div>
        )}
      </div>
      <RecentApps/>
    </motion.div>
  );
}
