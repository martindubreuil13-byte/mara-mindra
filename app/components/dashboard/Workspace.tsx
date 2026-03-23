"use client";

import { useEffect, useState } from "react";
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

const platforms = [
  { id: "linkedin", label: "LinkedIn" },
  { id: "youtube", label: "YouTube" },
  { id: "substack", label: "Substack" },
  { id: "facebook", label: "Facebook" },
  { id: "instagram", label: "Instagram" },
] as const;

const loadingSteps = [
  { text: "Analyzing your idea...", delay: 800 },
  { text: "Finding the angle...", delay: 1000 },
  { text: "Writing the hook...", delay: 1200 },
  { text: "Polishing the output...", delay: null },
] as const;

type PlatformId = (typeof platforms)[number]["id"];

type OutputSection = {
  label: string;
  content: string;
};

function parseOutputSections(output: string) {
  const lines = output.split("\n");
  const sections: OutputSection[] = [];
  let currentLabel = "";
  let currentContent: string[] = [];

  const pushSection = () => {
    if (!currentLabel && currentContent.length === 0) {
      return;
    }

    sections.push({
      label: currentLabel || "CONTENT",
      content: currentContent.join("\n").trim(),
    });
  };

  for (const line of lines) {
    const trimmedLine = line.trim();
    const isHeader =
      trimmedLine.endsWith(":") &&
      trimmedLine === trimmedLine.toUpperCase() &&
      trimmedLine.length < 30;

    if (isHeader) {
      pushSection();
      currentLabel = trimmedLine.slice(0, -1);
      currentContent = [];
      continue;
    }

    currentContent.push(line);
  }

  pushSection();

  const parsedSections = sections.filter((section) => section.content);

  if (parsedSections.length > 0) {
    return parsedSections;
  }

  if (output.trim()) {
    return [
      {
        label: "CONTENT",
        content: output.trim(),
      },
    ];
  }

  return [];
}

function buildCopyableOutput(sections: OutputSection[]) {
  return sections
    .map((section) => section.content.trim())
    .filter(Boolean)
    .join("\n\n");
}

export default function Workspace({ selectedAgent }: WorkspaceProps) {
  const showContentWorkspace = selectedAgent?.id === "content-agent";
  const [input, setInput] = useState("");
  const [platform, setPlatform] = useState<PlatformId>("linkedin");
  const [output, setOutput] = useState("");
  const [previousOutput, setPreviousOutput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [copyState, setCopyState] = useState<"idle" | "copied">("idle");

  const visibleOutput = output || previousOutput;
  const outputSections = parseOutputSections(visibleOutput);
  const fullOutput = buildCopyableOutput(outputSections);

  useEffect(() => {
    if (!loading || output) {
      setCurrentStepIndex(0);
      return;
    }

    const step = loadingSteps[currentStepIndex];

    if (!step || step.delay === null) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setCurrentStepIndex((current) =>
        Math.min(current + 1, loadingSteps.length - 1),
      );
    }, step.delay);

    return () => window.clearTimeout(timeoutId);
  }, [currentStepIndex, loading, output]);

  useEffect(() => {
    if (copyState !== "copied") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setCopyState("idle");
    }, 2000);

    return () => window.clearTimeout(timeoutId);
  }, [copyState]);

  const handleGenerate = async () => {
    if (!input.trim()) {
      setError("Please enter an idea before generating content.");
      return;
    }

    setLoading(true);
    setError("");
    setCopyState("idle");
    setCurrentStepIndex(0);
    setPreviousOutput(output);
    setOutput("");

    try {
      const response = await fetch("/api/generate-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          input,
          platform,
        }),
      });

      if (!response.ok) {
        const data = (await response.json()) as {
          error?: string;
        };
        throw new Error(data.error ?? "Something went wrong. Check your API configuration.");
      }

      if (!response.body) {
        throw new Error("Something went wrong. Check your API configuration.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedOutput = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          break;
        }

        const chunk = decoder.decode(value, { stream: true });

        if (!chunk) {
          continue;
        }

        accumulatedOutput += chunk;
        setOutput(accumulatedOutput);
      }

      accumulatedOutput += decoder.decode();

      if (accumulatedOutput.trim()) {
        setOutput(accumulatedOutput);
      }

      if (!accumulatedOutput.trim()) {
        throw new Error("Something went wrong. Check your API configuration.");
      }
    } catch {
      setOutput("");
      setError(
        "Something went wrong. Check your API configuration.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!fullOutput) {
      return;
    }

    try {
      await navigator.clipboard.writeText(fullOutput);
      setCopyState("copied");
    } catch {
      setError("Something went wrong. Check your API configuration.");
    }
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
                value={input}
                onChange={(event) => setInput(event.target.value)}
                className="resize-none border-[#00D4FF]/14 bg-[#101A2D] focus-visible:ring-[#00D4FF]/55"
              />
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-slate-500">
                Platform
              </p>
              <div className="flex flex-wrap gap-3">
                {platforms.map((platformOption) => (
                  <button
                    key={platformOption.id}
                    type="button"
                    onClick={() => setPlatform(platformOption.id)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/60 ${
                      platformOption.id === platform
                        ? "border-[#00D4FF]/40 bg-[#00D4FF]/14 text-[#8CEBFF] shadow-[0_0_0_1px_rgba(0,212,255,0.08),0_10px_30px_rgba(0,212,255,0.1)]"
                        : "border-white/10 bg-white/5 text-slate-400 hover:border-[#00D4FF]/24 hover:text-slate-200"
                    }`}
                  >
                    {platformOption.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="rounded-full border border-[#00D4FF]/16 bg-[#101A2D] px-3 py-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                Status: {selectedAgent.status}
              </div>
              <Button
                type="button"
                onClick={handleGenerate}
                disabled={loading}
                className="bg-[#00D4FF] text-[#07101C] shadow-[0_16px_36px_rgba(0,212,255,0.22)] hover:bg-[#3DDEFF] focus-visible:ring-[#00D4FF]/60 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Generate
              </Button>
            </div>

            {error ? (
              <div className="rounded-[20px] border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
                {error}
              </div>
            ) : null}

            <div className="flex-1 rounded-[24px] border border-dashed border-[#00D4FF]/24 bg-[#0F182A]/85 p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-medium uppercase tracking-[0.22em] text-slate-400">
                  Output
                </h3>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-500">
                    {visibleOutput ? "Ready" : "Empty"}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={loading || !visibleOutput}
                    className="rounded-full border border-[#00D4FF]/20 bg-[#101A2D] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-300 transition hover:border-[#00D4FF]/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {copyState === "copied" ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="relative mt-6 min-h-[220px]">
                {visibleOutput ? (
                  <div
                    className={`transition-opacity duration-300 ${
                      loading && !output ? "opacity-40" : "opacity-100"
                    }`}
                  >
                    <div className="rounded-[20px] border border-[#00D4FF]/12 bg-[#101A2D]/90 px-4 py-3 text-xs uppercase tracking-[0.24em] text-slate-400">
                      Generated for {platforms.find((item) => item.id === platform)?.label}
                    </div>
                    <div className="mt-6 space-y-6 transition-opacity duration-300">
                      {outputSections.map((section, index) => (
                        <div key={`${section.label}-${index}`}>
                          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#7BE7FF]">
                            {section.label}
                          </p>
                          <div className="mt-3 whitespace-pre-wrap text-base leading-8 text-slate-100">
                            {section.content}
                          </div>
                          {index < outputSections.length - 1 ? (
                            <div className="mt-6 h-px bg-white/8" />
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-[20px] border border-[#00D4FF]/12 bg-[#101A2D]/90 px-4 py-3 text-xs uppercase tracking-[0.24em] text-slate-400">
                    Generated for {platforms.find((item) => item.id === platform)?.label}
                  </div>
                )}

                {!output && !loading ? (
                  <div className="mt-4 flex h-[180px] items-center justify-center rounded-[20px] border border-white/6 bg-[#0B1221] px-6 text-center text-sm leading-6 text-slate-500">
                    Generated structured content will appear here once the Content Agent finishes the draft.
                  </div>
                ) : null}

                {loading && !output ? (
                  <div className="absolute inset-0 flex items-center justify-center rounded-[20px] bg-[#0F182A]/72 backdrop-blur-[1px]">
                    <div className="flex items-center gap-4 rounded-full border border-[#00D4FF]/18 bg-[#101A2D]/92 px-5 py-4 shadow-[0_18px_45px_rgba(0,0,0,0.28)]">
                      <span className="h-4 w-4 rounded-full border-2 border-[#00D4FF]/25 border-t-[#00D4FF] animate-spin" />
                      <div>
                        <p className="text-sm font-medium text-white">Thinking...</p>
                        <p className="mt-1 text-sm text-slate-400">
                          {loadingSteps[currentStepIndex].text}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}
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
