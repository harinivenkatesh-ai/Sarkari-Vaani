import { motion } from "motion/react";
import { CheckCircle2, Pencil, Check, Lock } from "lucide-react";
import RecentApps from "../common/RecentApps";
import { CONFIRM_ROWS } from "../../constants/screens";
import type { Screen } from "../../types/index";

interface ConfirmScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function ConfirmScreen({onNavigate}: ConfirmScreenProps) {
  return (
    <motion.div key="sc-confirm" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
        <h2 className="text-base md:text-lg font-bold text-[#1a2332] mb-1" style={{fontFamily:"'Poppins',sans-serif"}}>Here's what I understood</h2>
        <p className="text-xs md:text-sm text-[#6b7a8d] mb-4 md:mb-5">Please confirm before I search for government schemes.</p>
        <div className="space-y-2 mb-5">
          {CONFIRM_ROWS.map(({emoji,field,value}) => (
            <div key={field} className="flex items-center gap-3 px-3 md:px-4 py-3 rounded-xl bg-green-50 border border-green-100 group transition-all hover:border-green-200">
              <span className="text-base w-5 text-center flex-shrink-0">{emoji}</span>
              <span className="text-xs font-medium text-gray-500 w-20 md:w-28 flex-shrink-0">{field}</span>
              <span className="flex-1 text-xs md:text-sm font-semibold text-[#1a2332]">{value}</span>
              <CheckCircle2 size={14} className="text-[#2E7D32] flex-shrink-0"/>
              <button className="ml-1 p-1 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-green-100 transition-all"><Pencil size={11} className="text-gray-400"/></button>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <button onClick={() => onNavigate("matching")} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold btn-primary"
            style={{background:"linear-gradient(135deg,#2E7D32,#43a047)",boxShadow:"0 4px 16px rgba(46,125,50,0.3)"}}>
            <Check size={16}/>Yes, That's Correct
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors">
            <Pencil size={14}/>Edit Details
          </button>
        </div>
        <div className="flex items-center justify-center gap-2 text-xs text-gray-400"><Lock size={11}/><span>Your information is secure and used only to identify eligible schemes.</span></div>
      </div>
      <RecentApps/>
    </motion.div>
  );
}
