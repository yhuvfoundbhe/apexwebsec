import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE } from "@/lib/constants";
import { validateContactForm } from "@/lib/validators";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validationErrors = validateContactForm(body);

    if (validationErrors.length > 0) {
      return NextResponse.json(
        { error: validationErrors[0].message },
        { status: 400 }
      );
    }

    if (resend) {
      const fromEmail = process.env.RESEND_FROM_EMAIL || "ApexWebSec <onboarding@resend.dev>";
      await resend.emails.send({
        from: fromEmail,
        to: process.env.COMPANY_NOTIFICATION_EMAIL || SITE.email,
        subject: `[Contact] ${body.subject} — ${body.name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${body.name}</p>
          <p><strong>Email:</strong> ${body.email}</p>
          <p><strong>Subject:</strong> ${body.subject}</p>
          <p><strong>Message:</strong></p>
          <p>${body.message}</p>
        `,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
