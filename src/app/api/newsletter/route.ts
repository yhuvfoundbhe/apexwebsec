import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE } from "@/lib/constants";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
    }

    if (resend) {
      const fromEmail = process.env.RESEND_FROM_EMAIL || "ApexWebSec <onboarding@resend.dev>";
      await Promise.allSettled([
        resend.emails.send({
          from: fromEmail,
          to: email,
          subject: `Welcome to ${SITE.name} Security Insights`,
          html: `<p>Thank you for subscribing to the ${SITE.name} newsletter. You'll receive the latest cybersecurity insights and threat intelligence updates.</p>`,
        }),
        resend.emails.send({
          from: fromEmail,
          to: process.env.COMPANY_NOTIFICATION_EMAIL || SITE.email,
          subject: `[Newsletter] New subscriber: ${email}`,
          html: `<p>New newsletter subscriber: ${email}</p>`,
        }),
      ]);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter error:", error);
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}
