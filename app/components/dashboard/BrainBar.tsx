import Input from "../ui/Input";
import Textarea from "../ui/Textarea";

const brandFields = [
  {
    label: "Brand Name",
    type: "input" as const,
    defaultValue: "MARA",
    placeholder: "Enter brand name",
  },
  {
    label: "Voice / Tone",
    type: "textarea" as const,
    defaultValue: "Sharp, calm, strategic, and quietly confident.",
    placeholder: "Define brand voice",
  },
  {
    label: "Audience (ICP)",
    type: "textarea" as const,
    defaultValue:
      "Founders, operators, and lean teams building modern growth systems.",
    placeholder: "Describe target audience",
  },
  {
    label: "Content Goals",
    type: "textarea" as const,
    defaultValue:
      "Clarify positioning, generate authority, and create repeatable content output.",
    placeholder: "Outline content goals",
  },
];

export default function BrainBar() {
  return (
    <section className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,24,42,0.92),rgba(10,18,32,0.82))] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur sm:p-6">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
        <div className="max-w-md space-y-3">
          <p className="text-xs uppercase tracking-[0.45em] text-[#00D4FF]">
            MARA Brain
          </p>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Marketing Loop Interface
            </h1>
            <p className="text-sm leading-6 text-slate-400">
              MARA Brain - Defines how your system thinks.
            </p>
          </div>
        </div>

        <div className="grid flex-1 gap-4 md:grid-cols-2 xl:max-w-[980px]">
          {brandFields.map((field) => (
            <label key={field.label} className="block space-y-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-slate-500">
                {field.label}
              </span>
              {field.type === "input" ? (
                <Input
                  defaultValue={field.defaultValue}
                  placeholder={field.placeholder}
                  className="border-[#00D4FF]/14 bg-[#101A2D]/90 focus-visible:ring-[#00D4FF]/55"
                />
              ) : (
                <Textarea
                  defaultValue={field.defaultValue}
                  placeholder={field.placeholder}
                  rows={3}
                  className="min-h-[104px] resize-none border-[#00D4FF]/14 bg-[#101A2D]/90 focus-visible:ring-[#00D4FF]/55"
                />
              )}
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}
