import { motion } from "motion/react";
import { CheckCircle2, AlertCircle, Bot, Send, Pencil, Clock } from "lucide-react";
import type { Screen } from "../../types/index";
import type { Scheme } from "../../types/scheme";

interface ReviewDoc {
  label: string;
  ok: boolean;
  note?: string;
}

interface ReviewRow {
  label: string;
  value: string;
}

interface ReviewScreenProps {
  reviewRows: ReviewRow[];
  reviewDocs: ReviewDoc[];
  selectedScheme: Scheme | null;
  onNavigate: (screen: Screen) => void;
}

export default function ReviewScreen({reviewRows, reviewDocs, selectedScheme, onNavigate}: ReviewScreenProps) {
  return (
    <motion.div key="sc-review" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
        <h2 className="text-base md:text-lg font-bold text-[#1a2332] mb-1" style={{fontFamily:"'Poppins',sans-serif"}}>Review Your Application</h2>
        <p className="text-xs md:text-sm text-[#6b7a8d] mb-4 md:mb-5">Please verify your information before submitting.</p>
        <div className="space-y-2 mb-4">
          {reviewRows.map(({label,value}) => (
            <div key={label} className="flex items-center gap-3 px-3 md:px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <span className="text-xs font-medium text-gray-400 w-28 md:w-36 flex-shrink-0">{label}</span>
              <span className="flex-1 text-xs md:text-sm font-semibold text-[#1a2332]">{value}</span>
            </div>
          ))}
        </div>
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-[#1a2332] mb-2">Required Documents</h3>
          <div className="space-y-2">
            {reviewDocs.map(({label,ok,note}) => (
              <div key={label} className={`flex items-center gap-3 px-3 md:px-4 py-2.5 rounded-xl border ${ok?"bg-green-50 border-green-100":"bg-amber-50 border-amber-200"}`}>
                {ok ? <CheckCircle2 size={14} className="text-[#2E7D32] flex-shrink-0"/> : <AlertCircle size={14} className="text-amber-500 flex-shrink-0"/>}
                <span className="flex-1 text-xs md:text-sm font-medium text-[#1a2332]">{label}</span>
                {note && <span className="text-[10px] md:text-xs text-amber-600 font-medium">{note}</span>}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-5">
          <div className="flex items-center gap-2 mb-2"><div className="w-7 h-7 rounded-lg bg-[#2E7D32] flex items-center justify-center flex-shrink-0"><Bot size={12} className="text-white"/></div><p className="text-sm font-semibold text-[#2E7D32]">AI Review</p></div>
          <p className="text-xs md:text-sm text-green-800 leading-relaxed mb-2">🤖 AI has verified that you are eligible for {selectedScheme?.name??"this scheme"} based on the information provided.</p>
          <div className="flex items-center gap-2 text-xs text-amber-700"><AlertCircle size={11} className="text-amber-500"/>Any missing documents can be uploaded after submission.</div>
          <div className="mt-2 pt-2 border-t border-green-200 flex items-center gap-2"><Clock size={11} className="text-gray-400"/><span className="text-xs text-gray-500">Estimated approval: <strong className="text-[#1a2332]">{selectedScheme?.application_deadline??"15–30 Days"}</strong></span></div>
        </div>
        <div className="flex flex-col md:flex-row gap-3">
          <button onClick={() => onNavigate("submitted")} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold btn-primary"
            style={{background:"linear-gradient(135deg,#2E7D32,#43a047)",boxShadow:"0 4px 16px rgba(46,125,50,0.3)"}}><Send size={15}/>Confirm & Submit</button>
          <button onClick={() => onNavigate("application")} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"><Pencil size={14}/>Edit Application</button>
        </div>
      </div>
    </motion.div>
  );
}
