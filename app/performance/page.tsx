import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function PerformancePage() {
  return (
    <section className="space-y-8">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-[#37D3C1]">
            Performance
          </p>
          <h1 className="text-2xl font-semibold text-white">
            Signal Performance Deck
          </h1>
          <p className="max-w-2xl text-sm text-slate-400">
            Track resonance, conversions, and momentum without the noise.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary">Export Report</Button>
          <Button>Share Snapshot</Button>
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          { label: "Reach", value: "1.8M", trend: "+12%" },
          { label: "Engagement", value: "6.4%", trend: "+0.8%" },
          { label: "Pipeline Influence", value: "$420k", trend: "+9%" },
        ].map((metric) => (
          <Card key={metric.label} className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              {metric.label}
            </p>
            <p className="text-3xl font-semibold text-white">
              {metric.value}
            </p>
            <p className="text-sm text-[#37D3C1]">{metric.trend} this week</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <p className="text-sm font-medium text-white">Channel Heatmap</p>
          <div className="space-y-3">
            {[
              { channel: "LinkedIn", score: 86 },
              { channel: "Email", score: 74 },
              { channel: "Web", score: 68 },
              { channel: "Community", score: 62 },
            ].map((row) => (
              <div key={row.channel} className="space-y-2">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>{row.channel}</span>
                  <span className="text-slate-400">{row.score}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-[#37D3C1]"
                    style={{ width: `${row.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <p className="text-sm font-medium text-white">Conversion Notes</p>
          <div className="space-y-3 text-sm text-slate-300">
            <div className="rounded-xl border border-white/10 bg-[#0F1B2D] px-4 py-3">
              Q2 demo requests trending upward after founder POV series.
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0F1B2D] px-4 py-3">
              Highest-performing CTA: “Design your autonomous revenue flow.”
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0F1B2D] px-4 py-3">
              Cold traffic needs shorter video cutdowns for next sprint.
            </div>
          </div>
        </Card>
      </section>
    </section>
  );
}
