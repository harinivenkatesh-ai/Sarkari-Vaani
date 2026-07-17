import { Menu, Mic } from "lucide-react";
import Waveform from "../ui/Waveform";
import type { Screen } from "../../types/index";

interface MobileTopBarProps {
  darkMode: boolean;
  screen: Screen;
  micActive: boolean;
  MOB_STATUS: Record<Screen, string>;
  onOpenDrawer: () => void;
  onMicClick: () => void;
}

export default function MobileTopBar({darkMode, screen, micActive, MOB_STATUS, onOpenDrawer, onMicClick}: MobileTopBarProps) {
  return (
    <div className="md:hidden flex-shrink-0 border-b px-4 py-2.5 flex items-center gap-3"
      style={{background:darkMode?"#1e293b":"#fff", borderColor:darkMode?"rgba(255,255,255,0.08)":"#e5e7eb"}}>
      <button onClick={onOpenDrawer} className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 text-[#1a2332]">
        <Menu size={20}/>
      </button>
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <span className="text-sm font-bold text-[#2E7D32] flex-shrink-0" style={{fontFamily:"'Poppins',sans-serif"}}>Saarthi AI</span>
        <div className="flex-1 flex items-center gap-1.5 bg-green-50 border border-green-100 rounded-xl px-2.5 py-1.5 min-w-0 overflow-hidden">
          <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${micActive?"bg-red-500":"bg-[#2E7D32]"}`} style={{animation:"blink 1.2s ease-in-out infinite"}}/>
          <span className="text-[10px] font-semibold text-[#1a2332] truncate">{MOB_STATUS[screen]}</span>
          <Waveform active={micActive} sm/>
        </div>
      </div>
      <button onClick={onMicClick}
        className="w-10 h-10 rounded-full flex items-center justify-center shadow-md flex-shrink-0"
        style={{background:"#2E7D32", animation:micActive?"micRipple 1.5s ease-out infinite":"none"}}>
        <Mic size={18} className="text-white"/>
      </button>
    </div>
  );
}
