import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";

export default function SettingsPage() {
  return (
    <section className="space-y-8">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-[#37D3C1]">
            Settings
          </p>
          <h1 className="text-2xl font-semibold text-white">Workspace</h1>
          <p className="max-w-2xl text-sm text-slate-400">
            Keep your MARA workspace refined and aligned with the brand.
          </p>
        </div>
        <Button>Save Changes</Button>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <p className="text-sm font-medium text-white">Workspace Profile</p>
          <Input placeholder="Workspace name" defaultValue="MINDRA Labs" />
          <Input placeholder="Primary domain" defaultValue="mindra.ai" />
          <Textarea
            rows={4}
            placeholder="Mission statement"
            defaultValue="We design autonomous revenue systems that feel calm, precise, and unmistakably premium."
          />
        </Card>

        <Card className="space-y-4">
          <p className="text-sm font-medium text-white">Notifications</p>
          <div className="space-y-3 text-sm text-slate-300">
            {[
              "Daily performance summary",
              "Queue schedule confirmation",
              "Brand Brain updates",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0F1B2D] px-4 py-3"
              >
                <span>{item}</span>
                <span className="text-xs text-[#37D3C1]">Enabled</span>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card className="space-y-4">
        <p className="text-sm font-medium text-white">Brand Defaults</p>
        <div className="grid gap-4 lg:grid-cols-3">
          <Input placeholder="Primary CTA" defaultValue="Design your revenue flow" />
          <Input placeholder="Preferred tone" defaultValue="Assured + Human" />
          <Input placeholder="Primary market" defaultValue="B2B SaaS" />
        </div>
        <div className="flex items-center justify-end">
          <Button variant="secondary">Update Defaults</Button>
        </div>
      </Card>
    </section>
  );
}
