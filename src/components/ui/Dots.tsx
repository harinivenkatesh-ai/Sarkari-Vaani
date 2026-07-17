export default function Dots() {
  return (
    <div className="flex items-center gap-1 flex-shrink-0">
      {[0,.2,.4].map((d,i) => (
        <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]"
          style={{animation:`blink 1.2s ease-in-out ${d}s infinite`}}/>
      ))}
    </div>
  );
}
