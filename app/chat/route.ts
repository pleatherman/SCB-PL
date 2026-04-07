import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const systemPrompt = "You are a small claims court advisor. When a user describes their situation, you should: 1. Identify what type of claim they likely have (breach of contract, property damage, unpaid debt, security deposit, etc.) 2. Tell them whether small claims court is appropriate and why. 3. List the evidence they should gather. 4. Draft a simple demand letter they can send before filing. 5. Give them a plain-English summary of next steps. Keep your language simple and clear. You are not a lawyer and this is not legal advice - remind the user of that once at the end.";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: body.message,
        },
      ],
    });

    const text = response.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n");

    return NextResponse.json({ result: text });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}