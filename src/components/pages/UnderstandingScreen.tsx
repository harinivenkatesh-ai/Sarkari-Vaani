import { motion } from "motion/react";
import { CheckCircle2, Loader2, ArrowRight, Check } from "lucide-react";
import RecentApps from "../common/RecentApps";
import type { Screen } from "../../types/index";

interface UnderstandingScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function UnderstandingScreen({onNavigate}: UnderstandingScreenProps) {
  return (
    <motion.div key="sc-under" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-[#1a2332]">AI Understanding Your Request</h2>
          <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full flex items-center gap-1.5 border border-blue-100"><Loader2 size={10} className="animate-spin"/>Analysing</span>
        </div>
        <div className="space-y-2">
          {[{emoji:"👨",field:"Occupation",value:"Farmer",done:true},{emoji:"📍",field:"Location",value:"Thanjavur",done:true},{emoji:"🌾",field:"Crop",value:"Paddy",done:true},{emoji:"🌧",field:"Problem",value:"Heavy Rain Damage",done:true},{emoji:"🌐",field:"Language",value:"Tamil",done:true},{emoji:"💬",field:"Intent",value:"Find Government Support",done:false}].map(({emoji,field,value,done}) => (
            <div key={field} className={`flex items-center gap-3 px-3 md:px-4 py-2.5 rounded-xl border ${done?"bg-green-50 border-green-100":"bg-blue-50 border-blue-100"}`}>
              <span className="text-base w-5 text-center flex-shrink-0">{emoji}</span>
              <span className="text-xs font-medium text-gray-500 w-20 md:w-28 flex-shrink-0">{field}</span>
              <span className="flex-1 text-xs md:text-sm font-semibold text-[#1a2332]">{value}</span>
              {done ? <CheckCircle2 size={15} className="text-[#2E7D32] flex-shrink-0"/> : <Loader2 size={13} className="text-blue-500 animate-spin flex-shrink-0"/>}
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-[#1a2332]">AI Analysis</h2>
          <button onClick={() => onNavigate("confirm")} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2E7D32] text-white text-xs font-semibold hover:bg-[#1b5e20] transition-colors">Continue<ArrowRight size={11}/></button>
        </div>
        <div className="space-y-2.5">
          {[{label:"Speech converted to text",done:true},{label:"Language detected",done:true},{label:"Key information extracted",done:true},{label:"Finding relevant government schemes...",done:false}].map(({label,done}) => (
            <div key={label} className="flex items-center gap-3">
              {done ? <div className="w-5 h-5 rounded-full bg-[#2E7D32] flex items-center justify-center flex-shrink-0"><Check size={11} className="text-white"/></div>
                    : <div className="w-5 h-5 rounded-full border-2 border-blue-300 flex items-center justify-center flex-shrink-0"><Loader2 size={10} className="text-blue-500 animate-spin"/></div>}
              <span className={`text-xs md:text-sm ${done?"text-[#1a2332]":"text-blue-600 font-medium"}`}>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <RecentApps/>
    </motion.div>
  );
}
