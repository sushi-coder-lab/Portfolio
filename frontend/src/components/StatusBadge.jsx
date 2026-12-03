export default function StatusBadge({ label }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#263449] bg-[#101827] px-3.5 py-1.5 text-xs font-medium text-[#94A3B8]">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
      </span>
      <span className="text-[#F8FAFC]">{label}</span>
    </div>
  );
}
