import { NextResponse } from "next/server";
import { contact } from "../../data";

type InquiryBody = {
  name?: string;
  email?: string;
  topic?: string;
  preferredSlot?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryBody;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const topic = (body.topic ?? "Project Inquiry").trim();
    const preferredSlot = (body.preferredSlot ?? "Flexible").trim();
    const message = (body.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, email, and project brief." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const subject = `[Portfolio Call] ${topic} — ${name}`;
    const fullText = [
      `Name: ${name}`,
      `Reply-To: ${email}`,
      `Topic: ${topic}`,
      `Preferred Call Window: ${preferredSlot}`,
      ``,
      `Brief:`,
      message,
    ].join("\n");

    // Option 1: Direct delivery via Resend if configured in Vercel env
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio Inquiry <onboarding@resend.dev>",
          to: [contact.email],
          reply_to: email,
          subject,
          text: fullText,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({
          ok: true,
          mode: "server-sent",
          to: contact.email,
        });
      }
    }

    // Option 2: Formspree relay if configured in env
    const formspreeUrl = process.env.FORMSPREE_ENDPOINT;
    if (formspreeUrl) {
      const fsRes = await fetch(formspreeUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, topic, preferredSlot, message }),
      });
      if (fsRes.ok) {
        return NextResponse.json({
          ok: true,
          mode: "server-sent",
          to: contact.email,
        });
      }
    }

    // Default clean client dispatch links pre-filled for yabumac01@gmail.com
    const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(fullText)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      contact.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullText)}`;

    return NextResponse.json({
      ok: true,
      mode: "client-dispatch",
      to: contact.email,
      subject,
      fullText,
      mailtoUrl,
      gmailUrl,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process inquiry payload." },
      { status: 500 }
    );
  }
}
