import { NextResponse } from "next/server";
import {
  isContentPlatform,
  streamContent,
} from "@/lib/openai";

type GenerateContentBody = {
  input?: string;
  platform?: string;
};

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    console.error("❌ OPENAI_API_KEY is missing");
    return new Response(JSON.stringify({ error: "API key not configured" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  try {
    const body = (await request.json()) as GenerateContentBody;
    const input = body.input?.trim();
    const platform = body.platform?.trim().toLowerCase();

    if (!input) {
      return NextResponse.json(
        { error: "Please enter an idea before generating content." },
        { status: 400 },
      );
    }

    if (!platform || !isContentPlatform(platform)) {
      return NextResponse.json(
        { error: "Please select a supported platform." },
        { status: 400 },
      );
    }

    try {
      console.log("✅ OpenAI API key detected");
      const stream = await streamContent(input, platform, apiKey);

      return new Response(stream, {
        headers: {
          "Cache-Control": "no-cache, no-transform",
          "Content-Type": "text/plain; charset=utf-8",
        },
      });
    } catch (error) {
      console.error("OpenAI Error:", error);
      return new Response(
        JSON.stringify({ error: "Failed to generate content" }),
        {
          status: 500,
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Failed to generate content" },
      { status: 500 },
    );
  }
}
