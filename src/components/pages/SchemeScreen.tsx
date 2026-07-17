import { motion } from "motion/react";
import { Star, Check, ArrowRight } from "lucide-react";
import { eligibilitySummary, schemeKeyPoints } from "../../utils/scheme";
import type { Screen } from "../../types/index";
import type { Scheme } from "../../types/scheme";

interface SchemeScreenProps {
  selectedScheme: Scheme | null;
  onNavigate: (screen: Screen) => void;
}

export default function SchemeScreen({selectedScheme, onNavigate}: SchemeScreenProps) {
  return (
    <motion.div key="sc-scheme" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{boxShadow:"0 4px 24px rgba(0,0,0,0.08)"}}>
        <div className="px-5 md:px-6 py-5 md:py-6 flex items-start justify-between gap-4"
          style={{background:"linear-gradient(135deg,#1b5e20 0%,#2E7D32 60%,#43a047 100%)"}}>
          <div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold mb-2"><Star size={9} fill="white"/>Top AI Match</span>
            <h2 className="text-lg md:text-xl font-bold text-white mb-0.5" style={{fontFamily:"'Poppins',sans-serif"}}>{selectedScheme?.name??"—"}</h2>
            <p className="text-green-200 text-xs md:text-sm">{selectedScheme?.description??"No description available."}</p>
          </div>
          <div className="flex-shrink-0 bg-white/15 rounded-2xl px-3 md:px-4 py-2 md:py-3 text-center border border-white/20">
            <div className="text-2xl md:text-3xl font-black text-white leading-none" style={{fontFamily:"'Poppins',sans-serif"}}>Top</div>
            <div className="text-green-200 text-[10px] font-medium mt-0.5">Match</div>
          </div>
        </div>
        <div className="grid grid-cols-3 divide-x divide-gray-100 border-t border-gray-100">
          {[
            {icon:"💰",label:"Est. Benefit",value:selectedScheme?.benefit_text??"N/A"},
            {icon:"🌐",label:"Mode",         value:selectedScheme?.portal_url?"Online / Portal":"Via CSC"},
            {icon:"👨‍🌾",label:"Eligible",   value:eligibilitySummary(selectedScheme?.eligibility_criteria)},
          ].map(({icon,label,value}) => (
            <div key={label} className="px-3 md:px-5 py-3 md:py-4">
              <p className="text-[10px] md:text-xs text-gray-400 font-medium mb-1">{icon} {label}</p>
              <p className="text-xs md:text-sm font-bold text-[#1a2332]">{value}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
        <h3 className="text-sm font-semibold text-[#1a2332] mb-3">Key Benefits</h3>
        <div className="space-y-2">
          {schemeKeyPoints(selectedScheme).map((b,i) => (
            <div key={i} className="flex items-start gap-3 px-3 md:px-4 py-2.5 bg-green-50 rounded-xl border border-green-100">
              <div className="w-5 h-5 rounded-full bg-[#2E7D32] flex items-center justify-center flex-shrink-0 mt-0.5"><Check size={10} className="text-white"/></div>
              <span className="text-xs md:text-sm text-[#1a2332]">{b}</span>
            </div>
          ))}
        </div>
      </div>
      <button onClick={() => onNavigate("doccheck")} className="w-full py-4 rounded-2xl text-white font-bold text-base btn-primary flex items-center justify-center gap-2"
        style={{background:"linear-gradient(135deg,#2E7D32,#43a047)",boxShadow:"0 6px 20px rgba(46,125,50,0.35)"}}>
        Check My Documents <ArrowRight size={18}/>
      </button>
    </motion.div>
  );
}
