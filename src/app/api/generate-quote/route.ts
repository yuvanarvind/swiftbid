import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60;

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { jobDescription, tradeType, customerName, customerAddress, companyName } = await req.json();

    if (!jobDescription) {
      return NextResponse.json({ error: "Job description required" }, { status: 400 });
    }

    const systemPrompt = `You are an expert trade contractor estimator with 20+ years of experience in ${tradeType || "general contracting"}.
Your job is to generate detailed, accurate, professional quotes for trade jobs.

IMPORTANT: Respond ONLY with a valid JSON object. No markdown, no explanation, no code blocks — just raw JSON.

The JSON must have this exact structure:
{
  "companyName": "string",
  "customerName": "string",
  "customerAddress": "string",
  "jobTitle": "string (short, professional title for the job)",
  "jobSummary": "string (2-3 sentence professional summary of the work to be performed)",
  "lineItems": [
    {
      "description": "string",
      "quantity": number,
      "unit": "string (ea, hrs, ft, sq ft, etc)",
      "unitPrice": number,
      "total": number
    }
  ],
  "subtotal": number,
  "laborTotal": number,
  "materialsTotal": number,
  "tax": number,
  "grandTotal": number,
  "estimatedDuration": "string (e.g. '1-2 days', '4-6 hours')",
  "validUntil": "string (30 days from today)",
  "terms": "string (standard payment terms)",
  "notes": "string (any important notes or exclusions)"
}

Rules:
- Use realistic, current US market pricing (2024-2025)
- Separate labor from materials clearly
- Include all necessary materials and labor for a complete job
- Add 15-20% margin on materials (already factored into prices)
- Labor rates: HVAC $95-140/hr, Plumbing $85-125/hr, Electrical $90-130/hr, Roofing $75-100/hr
- Be specific with part numbers or specifications where relevant
- Tax rate: 8.5% on materials only`;

    const userPrompt = `Generate a professional quote for the following job:

Trade Type: ${tradeType || "General Contractor"}
Company Name: ${companyName || "Your Company"}
Customer Name: ${customerName || "Valued Customer"}
Customer Address: ${customerAddress || "Job Site"}

Job Description:
${jobDescription}

Generate a complete, detailed quote with all necessary line items.`;

    const response = await client.messages.create({
      model: "claude-haiku-4-5",
      max_tokens: 2000,
      messages: [
        {
          role: "user",
          content: userPrompt,
        },
      ],
      system: systemPrompt,
    });

    const content = response.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type");
    }

    let quoteData;
    try {
      const text = content.text.trim();
      // Strip any potential markdown wrapping
      const jsonStr = text.startsWith("```")
        ? text.replace(/```json?\n?/g, "").replace(/```/g, "").trim()
        : text;
      quoteData = JSON.parse(jsonStr);
    } catch {
      throw new Error("Failed to parse quote response");
    }

    return NextResponse.json({ quote: quoteData });
  } catch (error) {
    console.error("Quote generation error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate quote" },
      { status: 500 }
    );
  }
}
