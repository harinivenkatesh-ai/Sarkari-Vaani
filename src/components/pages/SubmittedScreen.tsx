import { motion } from "motion/react";
import { Check, ListChecks, Home } from "lucide-react";
import { SUBMIT_STEPS } from "../../constants/screens";
import type { Screen } from "../../types/index";
import type { Scheme } from "../../types/scheme";

interface SubmittedScreenProps {
  selectedScheme: Scheme | null;
  onNavigate: (screen: Screen) => void;
}

export default function SubmittedScreen({selectedScheme, onNavigate}: SubmittedScreenProps) {
  return (
    <motion.div key="sc-submitted" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 flex flex-col items-center text-center" style={{boxShadow:"0 4px 24px rgba(0,0,0,0.08)"}}>
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center mb-5"
          style={{background:"linear-gradient(135deg,#4ade80,#2E7D32)",boxShadow:"0 8px 32px rgba(46,125,50,0.3)",animation:"successPop 0.5s cubic-bezier(0.175,0.885,0.32,1.275) both"}}>
          <Check size={40} className="text-white" strokeWidth={3}/>
        </div>
        <h2 className="text-xl md:text-2xl font-black text-[#1a2332] mb-2" style={{fontFamily:"'Poppins',sans-serif"}}>Application Submitted!</h2>
        <p className="text-xs md:text-sm text-[#6b7a8d] leading-relaxed mb-6 max-w-md">Your application has been successfully submitted. Track it anytime from My Applications.</p>
        <div className="grid grid-cols-2 gap-3 w-full mb-6">
          {[{l:"Application ID",v:"APP-2026-584721",m:true},{l:"Scheme",v:selectedScheme?.name??"N/A"},{l:"Submitted On",v:"14 July 2026"},{l:"Est. Processing",v:selectedScheme?.application_deadline??"15–30 Days"}].map(({l,v,m}) => (
            <div key={l} className="bg-gray-50 rounded-xl p-3 md:p-4 border border-gray-100 text-left">
              <p className="text-[10px] md:text-xs text-gray-400 font-medium mb-1">{l}</p>
              <p className={`text-xs md:text-sm font-bold text-[#1a2332] ${m?"font-mono":""}`}>{v}</p>
            </div>
          ))}
        </div>
        <div className="w-full bg-green-50 rounded-2xl border border-green-100 p-4 md:p-5 mb-6 text-left">
          <h3 className="text-sm font-semibold text-[#1a2332] mb-3">What Happens Next</h3>
          <div>{SUBMIT_STEPS.map((step,i) => (
            <div key={step} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-[#2E7D32] flex items-center justify-center flex-shrink-0"><Check size={11} className="text-white"/></div>
                {i < SUBMIT_STEPS.length-1 && <div className="w-0.5 h-5 bg-green-300 my-1"/>}
              </div>
              <div className="pb-2.5 pt-0.5"><p className="text-xs md:text-sm text-[#1a2332] font-medium">{step}</p></div>
            </div>
          ))}</div>
        </div>
        <div className="flex flex-col md:flex-row gap-3 w-full">
          <button onClick={() => onNavigate("myapps")} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold btn-primary"
            style={{background:"linear-gradient(135deg,#2E7D32,#43a047)",boxShadow:"0 4px 16px rgba(46,125,50,0.3)"}}><ListChecks size={16}/>Track Application</button>
          <button onClick={() => onNavigate("home")} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"><Home size={15}/>Return Home</button>
        </div>
      </div>
    </motion.div>
  );
}
