import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";

export default function BrandBrainPage() {
  return (
    <section className="space-y-8">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-[#37D3C1]">
            Brand Brain
          </p>
          <h1 className="text-2xl font-semibold text-white">
            Brand Intelligence Core
          </h1>
          <p className="max-w-2xl text-sm text-slate-400">
            Keep a single, trustworthy source of truth for voice, tone, and key
            narratives that fuel every output.
          </p>
        </div>
        <Button>Sync Brand Memory</Button>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <p className="text-sm font-medium text-white">Brand Essence</p>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-center justify-between rounded-xl bg-[#0F1B2D] px-4 py-3">
              <span>Primary promise</span>
              <span className="text-white">Autonomous revenue clarity</span>
            </li>
            <li className="flex items-center justify-between rounded-xl bg-[#0F1B2D] px-4 py-3">
              <span>Signature value</span>
              <span className="text-white">Precision + calm execution</span>
            </li>
            <li className="flex items-center justify-between rounded-xl bg-[#0F1B2D] px-4 py-3">
              <span>Audience core</span>
              <span className="text-white">Modern growth leaders</span>
            </li>
          </ul>
        </Card>
        <Card className="space-y-4">
          <p className="text-sm font-medium text-white">Tone Pillars</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Strategic",
              "Assured",
              "Human",
              "Precise",
              "Optimistic",
              "Design-led",
            ].map((tone) => (
              <div
                key={tone}
                className="rounded-xl border border-white/10 bg-[#0F1B2D] px-4 py-3 text-sm text-slate-200"
              >
                {tone}
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-white">Memory Search</p>
          <span className="text-xs text-slate-400">
            Updated 2 hours ago
          </span>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Input placeholder="Search brand narrative, product lines, key claims" />
          <Input placeholder="Filter by campaign, persona, or channel" />
        </div>
        <Textarea
          rows={4}
          placeholder="Live brand narrative summary. Keep this tight, vivid, and aligned with leadership intent."
        />
        <div className="flex items-center justify-end">
          <Button variant="secondary">Update Narrative</Button>
        </div>
      </Card>
    </section>
  );
}
