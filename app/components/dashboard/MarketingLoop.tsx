import AgentCard from "./AgentCard";

type Agent = {
  id: string;
  name: string;
  status: string;
  description: string;
  isAvailable: boolean;
};

type MarketingLoopProps = {
  agents: readonly Agent[];
  selectedAgentId: string | null;
  onSelect: (agentId: string) => void;
};

function Connector({ isLast }: { isLast: boolean }) {
  if (isLast) {
    return (
      <div className="hidden xl:flex xl:w-[88px] xl:items-center xl:justify-center">
        <div className="flex items-center gap-2 text-[#00D4FF]/70">
          <span className="h-px w-10 bg-gradient-to-r from-[#00D4FF]/60 to-transparent" />
          <span className="text-lg">↺</span>
        </div>
      </div>
    );
  }

  return (
    <div className="hidden xl:flex xl:w-[88px] xl:items-center xl:justify-center">
      <div className="relative flex w-full items-center justify-center">
        <div className="absolute h-px w-full bg-gradient-to-r from-[#00D4FF]/15 via-[#00D4FF]/65 to-[#00D4FF]/15" />
        <div className="absolute h-px w-16 animate-pulse bg-gradient-to-r from-transparent via-[#76EAFF] to-transparent opacity-80" />
        <span className="relative bg-[#0B0F1A] px-2 text-lg text-[#00D4FF]">
          →
        </span>
      </div>
    </div>
  );
}

export default function MarketingLoop({
  agents,
  selectedAgentId,
  onSelect,
}: MarketingLoopProps) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,24,42,0.9),rgba(10,18,32,0.82))] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.4)] backdrop-blur sm:p-6">
      <div className="flex flex-col gap-2 border-b border-white/10 pb-5">
        <p className="text-xs uppercase tracking-[0.4em] text-[#00D4FF]">
          Marketing Loop
        </p>
        <h2 className="text-2xl font-semibold text-white">
          Department In Motion
        </h2>
        <p className="max-w-3xl text-sm leading-6 text-slate-400">
          Strategy becomes content, content moves into distribution, results
          feed analysis, and analysis sharpens the next cycle.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-4 xl:flex-row xl:items-stretch xl:gap-0">
        {agents.map((agent, index) => (
          <div
            key={agent.id}
            className="flex flex-col gap-4 xl:flex-row xl:items-stretch xl:gap-0"
          >
            <div className="xl:w-[260px] xl:flex-none">
              <AgentCard
                name={agent.name}
                status={agent.status}
                description={agent.description}
                isAvailable={agent.isAvailable}
                isSelected={selectedAgentId === agent.id}
                onSelect={() => {
                  if (agent.isAvailable) {
                    onSelect(agent.id);
                  }
                }}
              />
            </div>
            <Connector isLast={index === agents.length - 1} />
          </div>
        ))}
      </div>
    </section>
  );
}
