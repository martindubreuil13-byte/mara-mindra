"use client";

import { useState } from "react";
import BrainBar from "./components/dashboard/BrainBar";
import ContentQueue from "./components/dashboard/ContentQueue";
import MarketingLoop from "./components/dashboard/MarketingLoop";
import Workspace from "./components/dashboard/Workspace";

const agents = [
  {
    id: "strategist",
    name: "Strategist",
    status: "Not hired yet",
    description:
      "Future planning lead for campaign direction, positioning, and strategic sequencing.",
    isAvailable: false,
  },
  {
    id: "content-agent",
    name: "Content Agent",
    status: "Active",
    description:
      "Primary execution workspace for turning rough intent into structured marketing drafts.",
    isAvailable: true,
  },
  {
    id: "distribution",
    name: "Distribution",
    status: "Not hired yet",
    description:
      "Future publishing operator for channel routing, timing, and delivery automation.",
    isAvailable: false,
  },
  {
    id: "analyst",
    name: "Analyst",
    status: "Not hired yet",
    description:
      "Future measurement specialist for interpreting performance signals and feedback loops.",
    isAvailable: false,
  },
] as const;

type Agent = (typeof agents)[number];
type AgentId = Agent["id"];

export default function Home() {
  const [selectedAgentId, setSelectedAgentId] = useState<AgentId | null>(null);

  const selectedAgent =
    agents.find((agent) => agent.id === selectedAgentId) ?? null;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col gap-6 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
      <BrainBar />

      <MarketingLoop
        agents={agents}
        selectedAgentId={selectedAgentId}
        onSelect={(agentId) => setSelectedAgentId(agentId as AgentId)}
      />

      <Workspace selectedAgent={selectedAgent} />

      <ContentQueue />
    </main>
  );
}
