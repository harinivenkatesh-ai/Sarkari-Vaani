import React from "react";
import { Sparkles, Trophy, Check } from "lucide-react";
import { WF, SA, SD } from "../../constants/workflow";
import type { Screen } from "../../types/index";

interface WorkflowCardProps {
  screen: Screen;
  statusNode: React.ReactNode;
}

export default function WorkflowCard({screen, statusNode}: WorkflowCardProps) {
  const ai = SA[screen], du = SD[screen], allDone = du >= WF.length - 1;
  const pct = allDone ? 100 : Math.round((Math.max(0, du+1) / WF.length) * 100);
  return (
    <div className="hidden md:block bg-white rounded-2xl p-4 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.06)"}}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-green-50 flex items-center justify-center"><Sparkles size={12} className="text-[#2E7D32]"/></div>
          <h2 className="text-sm font-semibold text-[#1a2332]">Your Request In Progress</h2>
        </div>
        <div className="flex items-center gap-3">
          {screen === "myapps" && <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full"><Trophy size={11}/>Journey Complete</span>}
          <div className="flex items-center gap-1.5">
            <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#2E7D32] to-emerald-400 rounded-full transition-all duration-700" style={{width:`${pct}%`}}/>
            </div>
            <span className="text-xs font-bold text-[#2E7D32]">{pct}%</span>
          </div>
        </div>
      </div>
      <div className="flex items-start gap-0.5 mb-3">
        {WF.map((s,i) => {
          const done = allDone || i <= du, active = !allDone && i === ai;
          return (
            <div key={s.label} className="flex items-center flex-1 min-w-0">
              <div className="flex flex-col items-center min-w-0 flex-shrink-0">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-base border-2 transition-all duration-300
                  ${done?"border-[#2E7D32] bg-[#2E7D32]":active?"border-[#2E7D32] bg-white":"border-gray-200 bg-gray-50 opacity-40"}`}
                  style={active?{animation:"glowRing 2s ease-in-out infinite",boxShadow:"0 0 0 4px rgba(46,125,50,0.15)"}:{}}>
                  {done?<Check size={13} className="text-white"/>:s.icon}
                </div>
                <span className={`text-[8.5px] font-medium mt-0.5 text-center leading-tight
                  ${done||active?"text-[#2E7D32]":"text-gray-400"}`}>{s.label}</span>
              </div>
              {i < WF.length-1 && <div className={`flex-1 h-0.5 mx-0.5 rounded-full mb-4 transition-all duration-700
                ${(allDone||i<ai)?"bg-gradient-to-r from-[#2E7D32] to-emerald-400":"bg-gray-200"}`}/>}
            </div>
          );
        })}
      </div>
      {statusNode}
    </div>
  );
}
