import { AnimatePresence, motion } from "motion/react";
import { X, BadgeCheck } from "lucide-react";
import type { NavItem } from "../../constants/navigation";
import type { Screen } from "../../types/index";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  NAV_ITEMS: NavItem[];
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export default function MobileDrawer({open, onClose, NAV_ITEMS, currentScreen, onNavigate}: MobileDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="md:hidden fixed inset-0 z-50 flex"
          initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.2}}>
          <motion.nav className="w-72 h-full flex flex-col shadow-2xl"
            style={{background:"linear-gradient(160deg,#1b5e20 0%,#2E7D32 60%,#388e3c 100%)"}}
            initial={{x:"-100%"}} animate={{x:0}} exit={{x:"-100%"}} transition={{duration:.28,ease:[.32,.72,0,1]}}>
            <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10">
              <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/10 text-white"><X size={16}/></button>
              <div>
                <div className="text-white font-bold text-sm" style={{fontFamily:"'Poppins',sans-serif"}}>Saarthi AI</div>
                <div className="text-green-200 text-[10px]">Your Government Assistant</div>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto hide-scroll py-3 px-2 space-y-0.5">
              {NAV_ITEMS.map(({icon:Icon, label, badge, screen}) => (
                <button key={label} onClick={() => { if (screen) onNavigate(screen); onClose(); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all nav-pill
                    ${screen && screen===currentScreen?"bg-white text-[#2E7D32] active-nav":"text-green-100 hover:bg-white/10"}`}>
                  <div className="relative flex-shrink-0"><Icon size={18}/>
                    {badge && <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center">{badge}</span>}
                  </div>
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div className="px-3 pb-5 pt-3 border-t border-white/10">
              <div className="bg-white/10 rounded-2xl p-3">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#2E7D32] font-bold flex-shrink-0">R</div>
                  <div>
                    <div className="text-white font-semibold text-xs">Ramesh Kumar</div>
                    <div className="flex items-center gap-1"><BadgeCheck size={11} className="text-blue-300"/><span className="text-blue-200 text-[10px]">Verified Citizen</span></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] text-green-200 mb-1"><span>Profile Complete</span><span>72%</span></div>
                  <div className="h-1 bg-white/20 rounded-full overflow-hidden"><div className="h-full bg-white rounded-full" style={{width:"72%"}}/></div>
                </div>
              </div>
            </div>
          </motion.nav>
          <div className="flex-1 bg-black/40" onClick={onClose}/>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
