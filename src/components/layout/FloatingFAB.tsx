import { AnimatePresence, motion } from "motion/react";
import { X, Sparkles } from "lucide-react";
import type { ElementType } from "react";
import type { Screen } from "../../types/index";

interface FabAction {
  icon: ElementType;
  label: string;
  color: string;
}

interface FloatingFABProps {
  open: boolean;
  onToggle: () => void;
  FAB_ACTIONS: FabAction[];
  onNavigate: (screen: Screen) => void;
}

export default function FloatingFAB({open, onToggle, FAB_ACTIONS, onNavigate}: FloatingFABProps) {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open && (
          <motion.div className="flex flex-col gap-2 items-end"
            initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} transition={{duration:.2}}>
            {FAB_ACTIONS.map(({icon:Icon, label, color}, i) => (
              <motion.button key={label}
                onClick={() => {if(label==="Voice") onNavigate("listening"); onToggle();}}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-white text-sm font-semibold shadow-lg ${color}`}
                style={{animation:`slideInRight .${2+i}s ease both`}}
                whileHover={{scale:1.04}} whileTap={{scale:.97}}>
                <Icon size={15}/>{label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={onToggle}
        className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-all"
        style={{background:"linear-gradient(135deg,#2E7D32,#43a047)", animation:"fabPulse 2.5s ease-out infinite", boxShadow:"0 8px 24px rgba(46,125,50,0.4)"}}>
        <AnimatePresence mode="wait">
          {open
            ? <motion.div key="x" initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}} transition={{duration:.18}}><X size={22}/></motion.div>
            : <motion.div key="s" initial={{rotate:90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}} transition={{duration:.18}}><Sparkles size={22}/></motion.div>
          }
        </AnimatePresence>
      </button>
    </div>
  );
}
