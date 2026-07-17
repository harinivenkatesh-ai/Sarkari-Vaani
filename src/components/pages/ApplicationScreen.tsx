import { motion } from "motion/react";
import { Clock, Square, MicOff, CheckCircle2, Bot } from "lucide-react";
import type { Screen } from "../../types/index";

interface ApplicationScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function ApplicationScreen({onNavigate}: ApplicationScreenProps) {
  return (
    <motion.div key="sc-app" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 className="text-base md:text-lg font-bold text-[#1a2332] mb-1" style={{fontFamily:"'Poppins',sans-serif"}}>Let's Fill Your Application</h2>
            <p className="text-xs md:text-sm text-[#6b7a8d]">Answer a few simple voice questions.</p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-xs text-gray-400 font-medium mb-1 flex items-center gap-1 justify-end"><Clock size={10}/>~5 min</div>
            <div className="text-sm font-bold text-[#2E7D32]">Q 3 of 8</div>
            <div className="w-28 h-1.5 bg-gray-200 rounded-full mt-1.5 overflow-hidden"><div className="h-full bg-gradient-to-r from-[#2E7D32] to-emerald-400 rounded-full" style={{width:"37.5%"}}/></div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100 p-4 md:p-5 mb-4">
          <p className="text-[10px] font-semibold text-[#2E7D32] uppercase tracking-widest mb-2">Current Question</p>
          <h3 className="text-sm md:text-base font-bold text-[#1a2332] mb-1">What is your Aadhaar Number?</h3>
          <p className="text-xs text-gray-500">You may speak or type the number.</p>
        </div>
        <div className="bg-gray-50 rounded-2xl border border-gray-200 p-4 md:p-5 flex flex-col items-center gap-4 mb-4">
          <div className="flex items-center gap-3"><div className="w-3 h-3 rounded-full bg-red-500" style={{animation:"blink 0.8s ease-in-out infinite"}}/><span className="text-sm font-semibold text-[#1a2332]">Listening...</span></div>
          <div className="flex items-center gap-[4px]" style={{height:40}}>
            {[8,14,22,10,32,18,9,28,16,11,25,15,8,20,12,7,18,13,6,22,10].map((h,i) => (
              <div key={i} className="rounded-full bg-[#2E7D32]" style={{width:4,height:`${h}px`,animation:`saarthiPulse ${.45+i*.055}s ease-in-out infinite alternate`}}/>
            ))}
          </div>
          <div className="flex gap-3 w-full">
            <button onClick={() => onNavigate("review")} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 font-semibold text-sm"><Square size={13}/>Stop</button>
            <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm"><MicOff size={13}/>Type Instead</button>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-500 text-sm font-semibold hover:bg-gray-50 transition-colors">← Previous</button>
          <button onClick={() => onNavigate("review")} className="flex-1 py-3 rounded-xl text-white text-sm font-semibold btn-primary" style={{background:"linear-gradient(135deg,#2E7D32,#43a047)"}}>Next Question →</button>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-[#1a2332]">Application Summary</h3>
          <span className="text-xs text-[#2E7D32] font-semibold bg-green-50 px-2 py-0.5 rounded-full border border-green-100">2 / 8 Completed</span>
        </div>
        <div className="space-y-2 mb-3">
          {[{l:"Name",v:"Ramesh Kumar"},{l:"Village",v:"Melathur"},{l:"District",v:"Thanjavur"},{l:"Crop",v:"Paddy"},{l:"Problem",v:"Heavy Rain Damage"}].map(({l,v}) => (
            <div key={l} className="flex items-center gap-3 px-3 md:px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <span className="text-xs font-medium text-gray-400 w-16 md:w-20 flex-shrink-0">{l}</span>
              <span className="flex-1 text-xs md:text-sm font-semibold text-[#1a2332]">{v}</span>
              <CheckCircle2 size={12} className="text-[#2E7D32] flex-shrink-0"/>
            </div>
          ))}
        </div>
        <div className="flex items-start gap-2 bg-blue-50 rounded-xl px-3 md:px-4 py-3 border border-blue-100">
          <Bot size={12} className="text-blue-600 mt-0.5 flex-shrink-0"/>
          <p className="text-xs text-blue-600">Your answers are automatically filling the government application form.</p>
        </div>
      </div>
    </motion.div>
  );
}
