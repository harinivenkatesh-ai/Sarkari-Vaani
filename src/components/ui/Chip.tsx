export default function Chip({emoji, label}: {emoji: string; label: string}) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-green-50 border border-green-200 text-[10px] font-semibold text-[#2E7D32]">
      {emoji} {label}
    </span>
  );
}
