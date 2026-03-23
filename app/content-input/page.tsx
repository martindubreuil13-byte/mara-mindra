import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";

export default function ContentInputPage() {
  return (
    <section className="space-y-8">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-[#37D3C1]">
            Content Input
          </p>
          <h1 className="text-2xl font-semibold text-white">
            Brief Capture Studio
          </h1>
          <p className="max-w-2xl text-sm text-slate-400">
            Translate insights into structured briefs ready for the Content Lab
            and queue.
          </p>
        </div>
        <Button>Save Brief</Button>
      </header>

      <Card className="space-y-6">
        <div className="grid gap-4 lg:grid-cols-2">
          <Input placeholder="Campaign name" />
          <Input placeholder="Primary objective" />
          <Input placeholder="Target persona" />
          <Input placeholder="Primary channel" />
        </div>
        <Textarea
          rows={4}
          placeholder="Audience insight or trigger that inspired this request"
        />
        <Textarea
          rows={4}
          placeholder="Key message or creative direction"
        />
        <div className="flex flex-wrap gap-3">
          <Button>Send to Content Lab</Button>
          <Button variant="secondary">Save as Draft</Button>
          <Button variant="ghost">Clear</Button>
        </div>
      </Card>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          {
            title: "Brand Guardrails",
            body: "Auto-check against Brand Brain tone pillars and banned phrasing.",
          },
          {
            title: "Audience Context",
            body: "Reference persona, pain points, and objections before output.",
          },
          {
            title: "Channel Specs",
            body: "Length, CTA, and format requirements saved for reuse.",
          },
        ].map((item) => (
          <Card key={item.title} className="space-y-3">
            <p className="text-sm font-medium text-white">{item.title}</p>
            <p className="text-sm text-slate-400">{item.body}</p>
          </Card>
        ))}
      </section>
    </section>
  );
}
