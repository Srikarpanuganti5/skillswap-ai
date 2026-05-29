import { NextResponse } from "next/server";
import { generateProfileSummary } from "@/lib/openai";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const summary = await generateProfileSummary(payload);
    return NextResponse.json({ summary });
  } catch {
    return NextResponse.json({ error: "Could not regenerate profile summary." }, { status: 400 });
  }
}
