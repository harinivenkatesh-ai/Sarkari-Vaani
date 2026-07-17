import { WF, SA, SD } from "../../constants/workflow";
import type { Screen } from "../../types/index";

interface MobileProgressProps {
  screen: Screen;
}

export default function MobileProgress({screen}: MobileProgressProps) {
  const ai = SA[screen], du = SD[screen], allDone = du >= WF.length - 1;
  const idx = allDone ? WF.length - 1 : Math.min(ai, WF.length - 1);
  const pct = allDone ? 100 : Math.round((idx / (WF.length - 1)) * 100);
  return (
    <div className="md:hidden bg-white rounded-2xl px-4 py-3 border border-gray-100" style={{boxShadow:"0 2px 12px rgba(0,0,0,0.05)"}}>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5">
          <span className="text-base">{WF[idx].icon}</span>
          <span className="text-xs font-semibold text-[#1a2332]">{WF[idx].label}</span>
          {!allDone && <div className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" style={{animation:"blink 1.2s ease-in-out infinite"}}/>}
        </div>
        <span className="text-[10px] font-bold text-[#2E7D32]">{pct}%</span>
      </div>
      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-[#2E7D32] to-emerald-400 rounded-full transition-all duration-500" style={{width:`${pct}%`}}/>
      </div>
    </div>
  );
}
