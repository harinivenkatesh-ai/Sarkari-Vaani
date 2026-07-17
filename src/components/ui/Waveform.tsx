export default function Waveform({active, sm}: {active: boolean; sm?: boolean}) {
  const bars = [5,9,14,8,18,11,6,15,10,7,13,9,5];
  return (
    <div className="flex items-center gap-[2px]" style={{height:sm?18:26}}>
      {bars.map((h,i) => (
        <div key={i} className={`rounded-full transition-colors ${active ? "bg-[#2E7D32]" : "bg-gray-300"}`}
          style={{width:2, height:active ? `${sm ? Math.round(h*.55) : h}px` : "3px",
            animation:active ? `saarthiPulse ${.55+i*.065}s ease-in-out infinite alternate` : "none"}}/>
      ))}
    </div>
  );
}
