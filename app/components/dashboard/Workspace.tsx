"use client";

import { useState } from "react";
import Button from "../ui/Button";
import Textarea from "../ui/Textarea";

type SelectedAgent = {
  id: string;
  name: string;
  status: string;
} | null;

type WorkspaceProps = {
  selectedAgent: SelectedAgent;
};

export default function Workspace({ selectedAgent }: WorkspaceProps) {
  const showContentWorkspace = selectedAgent?.id === "content-agent";
  const [platforms, setPlatforms] = useState([
    { id: "linkedin", label: "LinkedIn", selected: true },
    { id: "youtube", label: "YouTube", selected: false },
    { id: "substack", label: "Substack", selected: false },
  ]);

  const togglePlatform = (platformId: string) => {
    setPlatforms((current) =>
      current.map((platform) =>
        platform.id === platformId
          ? { ...platform, selected: !platform.selected }
          : platform,
      ),
    );
  };

  return (
    <section className="rounded-[28px] border border-white/10 bg-[rgba(10,18,32,0.82)] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.4)] backdrop-blur sm:p-6">
      <div className="flex h-full flex-col">
        <div className="border-b border-white/10 pb-5">
          <p className="text-xs uppercase tracking-[0.4em] text-[#00D4FF]">
            Workspace
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-white">
            {showContentWorkspace
              ? "Content Agent - Execution Mode"
              : "No Active Workspace"}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            {showContentWorkspace
              ? "Turn raw ideas into structured content."
              : "Select the Content Agent from the marketing loop to begin execution."}
          </p>
        </div>

        {showContentWorkspace ? (
          <div className="mt-6 flex flex-1 flex-col gap-5">
            <div className="space-y-2">
              <label
                htmlFor="content-agent-input"
                className="text-xs font-medium uppercase tracking-[0.24em] text-slate-500"
              >
                Prompt Input
              </label>
              <Textarea
                id="content-agent-input"
                rows={8}
                placeholder="Drop your raw idea or intent here..."
                className="resize-none border-[#00D4FF]/14 bg-[#101A2D] focus-visible:ring-[#00D4FF]/55"
              />
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-slate-500">
                Platforms
              </p>
              <div className="flex flex-wrap gap-3">
                {platforms.map((platform) => (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => togglePlatform(platform.id)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/60 ${
                      platform.selected
                        ? "border-[#00D4FF]/40 bg-[#00D4FF]/14 text-[#8CEBFF] shadow-[0_0_0_1px_rgba(0,212,255,0.08),0_10px_30px_rgba(0,212,255,0.1)]"
                        : "border-white/10 bg-white/5 text-slate-400 hover:border-[#00D4FF]/24 hover:text-slate-200"
                    }`}
                  >
                    {platform.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="rounded-full border border-[#00D4FF]/16 bg-[#101A2D] px-3 py-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                Status: {selectedAgent.status}
              </div>
              <Button className="bg-[#00D4FF] text-[#07101C] shadow-[0_16px_36px_rgba(0,212,255,0.22)] hover:bg-[#3DDEFF] focus-visible:ring-[#00D4FF]/60">
                Generate
              </Button>
            </div>

            <div className="flex-1 rounded-[24px] border border-dashed border-[#00D4FF]/24 bg-[#0F182A]/85 p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-medium uppercase tracking-[0.22em] text-slate-400">
                  Output
                </h3>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-500">
                  Empty
                </span>
              </div>
              <div className="mt-6 flex h-[220px] items-center justify-center rounded-[20px] border border-white/6 bg-[#0B1221] px-6 text-center text-sm leading-6 text-slate-500">
                Generated structured content will appear here once the Content
                Agent workflow is connected.
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-1 items-center justify-center rounded-[24px] border border-dashed border-[#00D4FF]/24 bg-[#0F182A]/65 px-6 py-16 text-center">
            <div className="max-w-xs space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00D4FF]/24 bg-[#00D4FF]/10 text-[#7BE7FF] shadow-[0_0_24px_rgba(0,212,255,0.12)]">
                AI
              </div>
              <p className="text-lg font-medium text-white">
                Select the Content Agent to begin
              </p>
              <p className="text-sm leading-6 text-slate-400">
                The workspace opens below the loop when the active execution
                agent is selected.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
