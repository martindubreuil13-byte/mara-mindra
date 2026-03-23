import "server-only";

const OPENAI_API_URL = "https://api.openai.com/v1/responses";
const DEFAULT_MODEL = process.env.OPENAI_MODEL ?? "gpt-5";
const encoder = new TextEncoder();

export const brandContext = {
  brand: "ALGA",
  positioning: "Autonomous lead generation agent",
  voice: "direct, sharp, slightly provocative, no fluff",
  audience: "freelancers, solopreneurs, coaches, consultants",
  goal: "drive free trial signups",
} as const;

export const icpContext = {
  struggle: "inconsistent lead flow and time wasted prospecting",
  desire: "predictable pipeline and more client conversations",
  trigger: "fear of not having leads tomorrow",
} as const;

export const supportedPlatforms = [
  "linkedin",
  "youtube",
  "substack",
  "facebook",
  "instagram",
] as const;

export type ContentPlatform = (typeof supportedPlatforms)[number];

const productConstraints = `ALGA ONLY:
- finds leads
- enriches lead data with LinkedIn URL, email, and sometimes phone
- builds qualified prospect lists fast

ALGA NEVER:
- sends messages
- does outreach
- follows up
- books meetings
- opens conversations
- closes deals

If the user's idea suggests unsupported features, stay persuasive but factual.
Focus on lead speed, enriched data, time saved, and less manual prospecting.
Safe positioning examples:
- "ALGA finds the leads so you can focus on outreach."
- "ALGA removes the manual grind of lead hunting."
- "ALGA gives you qualified prospects fast."`;

const systemPrompt = `You are a founder-minded direct-response copywriter.

Write sharp, structured, conversion-focused content.
Short punchy sentences. No fluff. No corporate tone. No generic AI phrasing.
Slightly provocative is fine.
Start with an opinionated hook.
Include a believable CTA that creates free trial curiosity.
Use a concrete example or micro-story when it helps.

Stay factually accurate about ALGA.
${productConstraints}`;

const outputInstructions: Record<ContentPlatform, string> = {
  linkedin: `Return exactly in this structure:

HOOK:
(1 strong, bold sentence that stops scrolling)

BODY:
(2-4 short paragraphs, clean spacing, strong rhythm)

ENDING:
(natural curiosity-driven CTA that invites the free trial)`,
  youtube: `Return exactly in this structure:

TITLE:
(compelling, curiosity-driven)

SCRIPT:
(60-90 seconds, natural spoken tone)

CORE MESSAGE:
(1-2 lines summary)`,
  substack: `Return exactly in this structure:

TITLE:
(insight-driven, not clickbait)

ARTICLE:
(short but deep, structured thinking)

CLOSING:
(reflective or provocative ending with a natural CTA)`,
  facebook: `Return exactly in this structure:

HOOK:
(1 strong conversational opener)

BODY:
(2-4 short paragraphs with a slightly more relaxed but still sharp tone)

ENDING:
(natural curiosity-driven CTA)`,
  instagram: `Return exactly in this structure:

HOOK:
(1 punchy opening line)

BODY:
(short, high-impact lines with emotional weight)

ENDING:
(short CTA that creates curiosity without sounding forced)`,
};

type OpenAIResponsePayload = {
  error?: {
    message?: string;
  };
  output?: Array<{
    content?: Array<{
      text?: string;
      type?: string;
    }>;
  }>;
  output_text?: string;
};

export function isContentPlatform(value: string): value is ContentPlatform {
  return supportedPlatforms.includes(value as ContentPlatform);
}

function formatPlatform(platform: ContentPlatform) {
  switch (platform) {
    case "linkedin":
      return "LinkedIn";
    case "youtube":
      return "YouTube";
    case "substack":
      return "Substack";
    case "facebook":
      return "Facebook";
    case "instagram":
      return "Instagram";
  }
}

function buildUserPrompt(input: string, platform: ContentPlatform) {
  return `Brand:
${brandContext.brand}

Positioning:
${brandContext.positioning}

Audience:
${brandContext.audience}

Voice:
${brandContext.voice}

Primary Goal:
${brandContext.goal}

Core Pain:
${icpContext.struggle}

Desired Outcome:
${icpContext.desire}

Trigger:
${icpContext.trigger}

User Idea:
${input}

Platform:
${formatPlatform(platform)}

Instructions:
Highlight the pain of inconsistent leads.
Challenge manual prospecting.
Position ALGA as the system that removes lead hunting, not the system that does outreach.
Keep the writing sharp, lived-in, and founder-like.
No emojis. No hashtags. No filler.
If the idea implies unsupported features, redirect to truthful benefits without sounding defensive.

${outputInstructions[platform]}`;
}

async function createOpenAIStream(
  input: string,
  platform: ContentPlatform,
  apiKey: string,
) {
  const response = await fetch(OPENAI_API_URL, {
    cache: "no-store",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: DEFAULT_MODEL,
      stream: true,
      reasoning: { effort: "low" },
      instructions: systemPrompt,
      input: buildUserPrompt(input, platform),
    }),
  });

  if (!response.ok) {
    const payload = (await response.json()) as OpenAIResponsePayload;
    throw new Error(payload.error?.message ?? "OpenAI request failed.");
  }

  if (!response.body) {
    throw new Error("OpenAI did not return a stream.");
  }

  return response.body;
}

function extractSseData(block: string) {
  const lines = block.split("\n");
  const dataLines = lines
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice(5).trimStart());

  return dataLines.join("\n").trim();
}

export async function streamContent(
  input: string,
  platform: ContentPlatform,
  apiKey: string,
) {
  try {
    const upstream = await createOpenAIStream(input, platform, apiKey);
    const reader = upstream.getReader();
    const decoder = new TextDecoder();

    return new ReadableStream<Uint8Array>({
      async start(controller) {
        let buffer = "";

        try {
          while (true) {
            const { done, value } = await reader.read();

            if (done) {
              break;
            }

            buffer += decoder.decode(value, { stream: true });
            const blocks = buffer.split("\n\n");
            buffer = blocks.pop() ?? "";

            for (const block of blocks) {
              const data = extractSseData(block);

              if (!data || data === "[DONE]") {
                continue;
              }

              const event = JSON.parse(data) as {
                delta?: string;
                error?: {
                  message?: string;
                };
                type?: string;
              };

              if (event.type === "response.output_text.delta" && event.delta) {
                controller.enqueue(encoder.encode(event.delta));
              }

              if (event.type === "error") {
                throw new Error(event.error?.message ?? "OpenAI stream failed.");
              }
            }
          }

          buffer += decoder.decode();

          if (buffer.trim()) {
            const data = extractSseData(buffer);

            if (data && data !== "[DONE]") {
              const event = JSON.parse(data) as {
                delta?: string;
                error?: {
                  message?: string;
                };
                type?: string;
              };

              if (event.type === "response.output_text.delta" && event.delta) {
                controller.enqueue(encoder.encode(event.delta));
              }
            }
          }

          controller.close();
        } catch (error) {
          controller.error(error);
        } finally {
          reader.releaseLock();
        }
      },
    });
  } catch (error) {
    console.error("OpenAI Error:", error);
    throw new Error("Failed to generate content");
  }
}
