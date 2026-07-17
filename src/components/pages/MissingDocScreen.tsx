import { motion } from "motion/react";
import { AlertCircle, MapPin, Clock, Navigation, Phone, ArrowRight } from "lucide-react";
import { MISSING_TL } from "../../constants/screens";
import type { Scheme } from "../../types/scheme";

interface MissingDocScreenProps {
  missingDocName: string;
  selectedScheme: Scheme | null;
  onResumeApp: () => void;
}

export default function MissingDocScreen({missingDocName, selectedScheme, onResumeApp}: MissingDocScreenProps) {
  return (
    <motion.div key="sc-missingdoc" className="space-y-4" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,delay:.05}}>
      <div className="bg-white rounded-2xl p-5 md:p-6 border border-gray-100" style={{boxShadow:"0 4px 24px rgba(0,0,0,0.08)"}}>
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center mx-auto mb-3">
            <AlertCircle size={28} className="text-orange-500"/>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-[#1a2332] mb-1" style={{fontFamily:"'Poppins',sans-serif"}}>Don't worry.</h2>
          <p className="text-base md:text-lg font-semibold text-[#2E7D32]">I'll help you get this document.</p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 md:p-5 mb-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white border border-orange-100 flex items-center justify-center flex-shrink-0 text-3xl shadow-sm">📄</div>
            <div>
              <h3 className="font-bold text-[#1a2332] text-base">{missingDocName||"Document"}</h3>
              <p className="text-xs text-gray-500 mt-0.5"><span className="font-medium">Required for:</span> {selectedScheme?.name??"scheme application"}</p>
              <p className="text-xs text-gray-500 mt-0.5"><span className="font-medium">Scheme:</span> {selectedScheme?.category??"Government"}</p>
            </div>
          </div>
        </div>
        <h3 className="text-sm font-semibold text-[#1a2332] mb-4">Step-by-step guide to get it:</h3>
        <div className="mb-5">
          {MISSING_TL.map((step,i) => (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-[#2E7D32] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">{i+1}</div>
                {i < MISSING_TL.length-1 && <div className="w-0.5 h-7 bg-green-200 my-1"/>}
              </div>
              <div className="pb-4 pt-1.5"><p className="text-sm text-[#1a2332] font-medium leading-tight">{step}</p></div>
            </div>
          ))}
        </div>
        <div className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden mb-5">
          <div className="h-24 bg-gradient-to-br from-green-100 to-emerald-200 flex items-center justify-center relative">
            <div className="absolute inset-0 opacity-20" style={{backgroundImage:"radial-gradient(circle,#2E7D32 1px,transparent 1px)",backgroundSize:"20px 20px"}}/>
            <div className="bg-white rounded-xl px-3 py-2 shadow-md flex items-center gap-2 relative">
              <MapPin size={15} className="text-red-500"/>
              <span className="text-xs font-semibold text-[#1a2332]">Nearest Government Office</span>
            </div>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#1a2332]">Issuing Authority</p>
              <p className="text-[11px] text-gray-400 mt-0.5 flex items-center gap-1"><Clock size={10}/>Mon–Sat: 9:00 AM – 5:00 PM</p>
              <p className="text-[11px] text-[#2E7D32] font-medium mt-0.5 flex items-center gap-1"><MapPin size={10}/>Nearest office</p>
            </div>
            <div className="flex flex-col gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2E7D32] text-white text-xs font-semibold hover:bg-[#1b5e20] transition-colors"><Navigation size={11}/>Navigate</button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 text-xs font-semibold hover:bg-gray-50 transition-colors"><Phone size={11}/>Call Office</button>
            </div>
          </div>
        </div>
        <button onClick={onResumeApp} className="w-full py-4 rounded-2xl text-white font-bold text-base btn-primary flex items-center justify-center gap-2"
          style={{background:"linear-gradient(135deg,#2E7D32,#43a047)",boxShadow:"0 6px 20px rgba(46,125,50,0.35)"}}>
          <ArrowRight size={18}/>Resume Application
        </button>
        <p className="text-center text-xs text-gray-400 mt-3">You can upload {missingDocName||"this document"} later in the application.</p>
      </div>
    </motion.div>
  );
}
