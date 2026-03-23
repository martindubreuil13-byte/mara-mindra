type AgentCardProps = {
  name: string;
  status: string;
  description: string;
  isAvailable: boolean;
  isSelected: boolean;
  onSelect?: () => void;
};

export default function AgentCard({
  name,
  status,
  description,
  isAvailable,
  isSelected,
  onSelect,
}: AgentCardProps) {
  return (
    <button
      type="button"
      disabled={!isAvailable}
      onClick={onSelect}
      className={`group rounded-[24px] border p-5 transition duration-200 ${
        isSelected
          ? "border-[#00D4FF]/60 bg-[#101A2D] shadow-[0_0_0_1px_rgba(0,212,255,0.18),0_26px_56px_rgba(0,212,255,0.16)]"
          : isAvailable
            ? "border-white/10 bg-[#0F182A]/92 shadow-[0_18px_45px_rgba(0,0,0,0.32)] hover:border-[#00D4FF]/40 hover:shadow-[0_0_0_1px_rgba(0,212,255,0.1),0_24px_45px_rgba(0,212,255,0.12)]"
            : "border-white/8 bg-[#0C1423]/78 opacity-60"
      } ${isAvailable ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/60" : "cursor-not-allowed text-left"} text-left`}
    >
      <div className="flex min-h-[220px] flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-lg font-semibold text-white">{name}</p>
            <span
              className={`inline-flex rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] ${
                isAvailable
                  ? "border border-[#00D4FF]/30 bg-[#00D4FF]/12 text-[#7BE7FF]"
                  : "border border-white/10 bg-white/5 text-slate-400"
              }`}
            >
              {status}
            </span>
          </div>

          <span
            className={`mt-1 h-2.5 w-2.5 rounded-full transition ${
              isAvailable
                ? "bg-[#00D4FF] shadow-[0_0_16px_#00D4FF]"
                : "bg-slate-600"
            }`}
          />
        </div>

        <p className="mt-5 text-sm leading-6 text-slate-400">{description}</p>

        <div className="mt-auto pt-6">
          <div
            className={`inline-flex rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] ${
              isAvailable
                ? "border border-[#00D4FF]/24 bg-[#00D4FF]/10 text-[#9BEFFF]"
                : "border border-white/10 bg-white/5 text-slate-500"
            }`}
          >
            {isAvailable ? "Open Workspace" : "Coming soon"}
          </div>
        </div>
      </div>
    </button>
  );
}
