import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const queueItems = [
  {
    title: "Founder POV: The calm revenue stack",
    channel: "LinkedIn",
    date: "Tomorrow 10:30",
  },
  {
    title: "Carousel: 5 signals your pipeline is leaking",
    channel: "Instagram",
    date: "Thu 09:00",
  },
  {
    title: "Launch email: MARA product reveal",
    channel: "Email",
    date: "Fri 13:00",
  },
  {
    title: "Product spotlight: Autonomy engine",
    channel: "Website",
    date: "Mon 08:00",
  },
];

export default function QueuePage() {
  return (
    <section className="space-y-8">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-[#37D3C1]">
            Queue
          </p>
          <h1 className="text-2xl font-semibold text-white">
            Scheduled Drops
          </h1>
          <p className="max-w-2xl text-sm text-slate-400">
            Coordinate upcoming releases and ensure every channel is aligned with
            the brand pulse.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary">Reorder Queue</Button>
          <Button>Schedule Drop</Button>
        </div>
      </header>

      <Card className="space-y-4">
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>Next 7 scheduled assets</span>
          <span className="text-[#37D3C1]">All channels</span>
        </div>
        <div className="space-y-3">
          {queueItems.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2 rounded-xl border border-white/10 bg-[#0F1B2D] px-4 py-3 text-sm text-slate-200 lg:flex-row lg:items-center lg:justify-between"
            >
              <div>
                <p className="font-medium text-white">{item.title}</p>
                <p className="text-xs text-slate-400">{item.channel}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#0B0F1A] px-3 py-1 text-xs text-slate-300">
                  {item.date}
                </span>
                <Button variant="ghost">View</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
