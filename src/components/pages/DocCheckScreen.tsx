import { AnimatePresence, motion } from "motion/react";
import { Volume2, Check } from "lucide-react";
import type { Screen } from "../../types/index";
import type { Scheme } from "../../types/scheme";

interface DocCheckScreenProps {
  docIndex: number;
  docCount: number;
  curDocName: string;
  selectedScheme: Scheme | null;
  onHaveDoc: () => void;
  onDontHaveDoc: () => void;
}

export default function DocCheckScreen({docIndex, docCount, curDocName, selectedScheme, onHaveDoc, onDontHaveDoc}: DocCheckScreenProps) {
  return (
    <motion.div key="sc-doccheck" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>
      <div className="bg-white rounded-2xl p-5 md:p-6 border border-gray-100" style={{boxShadow:"0 4px 24px rgba(0,0,0,0.08)"}}>
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 className="text-base md:text-lg font-bold text-[#1a2332]" style={{fontFamily:"'Poppins',sans-serif"}}>Document Check</h2>
            <p className="text-xs md:text-sm text-[#6b7a8d] mt-0.5">I'll ask about each document one at a time.</p>
          </div>
          <div className="flex-shrink-0 bg-green-50 border border-green-100 rounded-xl px-3 py-1.5 text-center">
            <p className="text-[10px] text-gray-400 font-medium">Document</p>
            <p className="text-sm font-bold text-[#2E7D32]">{docIndex+1} of {docCount}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 mb-6">
          {Array.from({length:docCount}).map((_,i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i<docIndex?"bg-[#2E7D32]":i===docIndex?"bg-[#2E7D32] opacity-50":"bg-gray-200"}`}/>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={`doc-${docIndex}`} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} transition={{duration:.22}}>
            <div className="flex flex-col items-center gap-5 py-2">
              <div className="w-32 h-32 md:w-44 md:h-44 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-200 flex items-center justify-center shadow-lg">
                <span className="text-6xl md:text-7xl">📄</span>
              </div>
              <div className="text-center">
                <h3 className="text-lg md:text-xl font-bold text-[#1a2332] mb-1">{curDocName}</h3>
                <p className="text-xs text-gray-400">Required for: <span className="font-medium text-gray-600">{selectedScheme?.name??"scheme application"}</span></p>
              </div>
              <div className="w-full bg-gray-50 rounded-2xl p-4 border border-gray-100 text-center">
                <p className="text-sm font-semibold text-[#1a2332] mb-1">Do you have this document?</p>
                <p className="text-xs text-gray-400 flex items-center justify-center gap-1"><Volume2 size={11}/>Saarthi AI will read the options aloud.</p>
              </div>
              <div className="flex flex-col md:flex-row gap-3 w-full">
                <button onClick={onHaveDoc} className="flex-1 flex items-center justify-center gap-2 py-4 md:py-3.5 rounded-2xl text-white font-bold text-base md:text-sm btn-primary"
                  style={{background:"linear-gradient(135deg,#2E7D32,#43a047)",boxShadow:"0 4px 16px rgba(46,125,50,0.3)"}}>
                  <Volume2 size={14} className="opacity-70"/><Check size={18}/>Yes, I Have It ✅
                </button>
                <button onClick={onDontHaveDoc} className="flex-1 flex items-center justify-center gap-2 py-4 md:py-3.5 rounded-2xl bg-red-50 border-2 border-red-200 text-red-600 font-bold text-base md:text-sm hover:bg-red-100 transition-colors">
                  <Volume2 size={14} className="opacity-70"/>No, I Don't Have It ❌
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
