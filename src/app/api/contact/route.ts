import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email } = body;

    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: "Name, phone, and email are required fields." },
        { status: 400 },
      );
    }

    const webhookUrl = process.env.FAMORA_CONTACT_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        { error: "Contact delivery is not configured. Please use the email link instead." },
        { status: 503 },
      );
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, timestamp: new Date().toISOString() }),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "The enquiry could not be delivered." }, { status: 502 });
    }

    return NextResponse.json({ success: true, message: "Request submitted successfully." });
  } catch {
    return NextResponse.json(
      { error: "Failed to process request. Please email hello@famoramarketing.com." },
      { status: 500 },
    );
  }
}
