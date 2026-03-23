import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const experiments = [
  {
    title: "Founder POV Series",
    status: "In review",
    note: "3 LinkedIn drafts aligned to leadership narrative.",
  },
  {
    title: "Product Teardown",
    status: "Ready",
    note: "Visual carousel with key differentiators and CTA.",
  },
  {
    title: "Customer Proof",
    status: "Draft",
    note: "Case story synopsis awaiting metrics confirmation.",
  },
];

export default function ContentLabPage() {
  return (
    <section className="space-y-8">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-[#37D3C1]">
            Content Lab
          </p>
          <h1 className="text-2xl font-semibold text-white">
            Experiment + Iterate
          </h1>
          <p className="max-w-2xl text-sm text-slate-400">
            Explore concepts, workshop narratives, and refine output before
            scheduling.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary">Review Drafts</Button>
          <Button>New Experiment</Button>
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-3">
        {experiments.map((item) => (
          <Card key={item.title} className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-white">{item.title}</p>
              <span className="rounded-full bg-[#0F1B2D] px-3 py-1 text-xs text-[#37D3C1]">
                {item.status}
              </span>
            </div>
            <p className="text-sm text-slate-400">{item.note}</p>
            <Button variant="ghost">Open</Button>
          </Card>
        ))}
      </section>

      <Card className="space-y-4">
        <p className="text-sm font-medium text-white">Lab Insights</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#0F1B2D] p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Velocity
            </p>
            <p className="mt-3 text-2xl font-semibold text-white">+18%</p>
            <p className="text-xs text-slate-400">Week over week</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0F1B2D] p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Resonance
            </p>
            <p className="mt-3 text-2xl font-semibold text-white">High</p>
            <p className="text-xs text-slate-400">Brand-safe outputs</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0F1B2D] p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Approvals
            </p>
            <p className="mt-3 text-2xl font-semibold text-white">7</p>
            <p className="text-xs text-slate-400">Pending in queue</p>
          </div>
        </div>
      </Card>
    </section>
  );
}
