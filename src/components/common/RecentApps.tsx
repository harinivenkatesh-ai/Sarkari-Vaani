import { ChevronRight, Check } from "lucide-react";

export default function RecentApps() {
  return (
    <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100" style={{boxShadow:"0 2px 16px rgba(0,0,0,0.05)"}}>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-[#1a2332]">Recent Applications</h2>
        <button className="text-xs text-[#2E7D32] font-medium hover:underline flex items-center gap-0.5">View All<ChevronRight size={12}/></button>
      </div>
      <div className="md:hidden space-y-2">
        {[{s:"PM Fasal Bima Yojana",st:"Submitted",cl:"bg-blue-50 text-blue-700"},{s:"PM Awas Yojana",st:"Approved",cl:"bg-green-50 text-green-700"}].map(a => (
          <div key={a.s} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
            <p className="text-xs font-semibold text-[#1a2332]">{a.s}</p>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${a.cl}`}>{a.st}</span>
          </div>
        ))}
      </div>
      <table className="hidden md:table w-full text-sm">
        <thead><tr className="border-b border-gray-100">
          {["Scheme Name","Application ID","Submitted On","Status"].map(h => (
            <th key={h} className="text-left text-xs text-gray-400 font-medium pb-2 pr-4">{h}</th>
          ))}
        </tr></thead>
        <tbody>
          {[
            {s:"PM Fasal Bima Yojana",sub:"PM Kisan Samman Nidhi",id:"PMFBY/2024/03/034",d:"18 May 2024",cl:"bg-blue-50 text-blue-700",dot:"bg-blue-500",st:"Submitted"},
            {s:"PM Awas Yojana – Gramin",sub:"Housing for All",id:"PMAY/2024/01/112",d:"02 Mar 2024",cl:"bg-green-50 text-green-700",dot:"",st:"Approved"},
          ].map(a => (
            <tr key={a.id} className="hover:bg-gray-50 transition-colors cursor-pointer">
              <td className="py-3 pr-4"><div className="font-semibold text-[#1a2332] text-sm">{a.s}</div><div className="text-xs text-gray-400">{a.sub}</div></td>
              <td className="py-3 pr-4 text-xs font-mono text-gray-500">{a.id}</td>
              <td className="py-3 pr-4 text-xs text-gray-500">{a.d}</td>
              <td className="py-3"><span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${a.cl}`}>
                {a.dot ? <div className={`w-1.5 h-1.5 rounded-full ${a.dot}`}/> : <Check size={10}/>}{a.st}
              </span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
