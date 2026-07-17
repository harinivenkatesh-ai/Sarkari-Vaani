import { motion } from "motion/react";
import { Square, RotateCcw } from "lucide-react";
import Waveform from "../ui/Waveform";
import RecentApps from "../common/RecentApps";
import { CONV_LINES } from "../../constants/screens";
import type { Screen } from "../../types/index";

interface ListeningScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function ListeningScreen({onNavigate}: ListeningScreenProps) {
  return (
    <motion.div key="sc-listen" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
        <h2 className="text-sm font-semibold text-[#1a2332] mb-4">Voice Conversation</h2>
        <div className="flex gap-3 md:gap-4">
          <div className="flex-shrink-0 flex flex-col items-center gap-1.5">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-amber-100 border-2 border-amber-200 flex items-center justify-center text-xl md:text-2xl">👨‍🌾</div>
            <span className="text-[10px] text-gray-400 font-medium">Ramesh</span>
          </div>
          <div className="flex-1 space-y-2">
            {CONV_LINES.map((l,i) => <div key={i} className="bg-green-50 border border-green-100 rounded-2xl rounded-tl-sm px-3 md:px-4 py-2.5 text-sm text-[#1a2332] leading-relaxed">{l}</div>)}
            <div className="flex items-center gap-1.5 px-3 py-3 bg-gray-50 rounded-2xl rounded-tl-sm w-14 border border-gray-100">
              {[0,.2,.4].map((d,i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-gray-400" style={{animation:`blink 1s ease-in-out ${d}s infinite`}}/>)}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-[#1a2332]">Live Transcript</h2>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#2E7D32]" style={{animation:"blink 1.2s ease-in-out infinite"}}/>
            <span className="text-xs font-medium text-[#2E7D32]">Listening in Tamil</span>
            <Waveform active={true}/>
          </div>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-1.5">
          {CONV_LINES.map((l,i) => <p key={i} className="text-sm text-[#1a2332] leading-relaxed"><span className="text-gray-400 text-xs font-mono mr-2">{String(i+1).padStart(2,"0")}</span>{l}</p>)}
          <div className="flex items-center gap-1.5 pt-1"><span className="text-gray-300 text-xs font-mono">05</span><span className="inline-block w-0.5 h-4 bg-[#2E7D32] ml-1" style={{animation:"blink 0.8s ease-in-out infinite"}}/></div>
        </div>
      </div>
      <div className="md:hidden flex gap-3">
        <button onClick={() => onNavigate("understanding")} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-600 font-semibold text-sm"><Square size={15}/>Stop</button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl border border-gray-200 text-gray-500 font-semibold text-sm"><RotateCcw size={15}/>Restart</button>
      </div>
      <RecentApps/>
    </motion.div>
  );
}
