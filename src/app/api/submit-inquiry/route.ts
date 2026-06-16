import { NextResponse } from "next/server";
import { Resend } from "resend";
import { PACKAGES, SITE } from "@/lib/constants";
import { generateTicketId, generateInvoiceNumber, formatDate } from "@/lib/utils";
import { validateInquiryForm } from "@/lib/validators";
import { clientConfirmationEmail, companyNotificationEmail } from "@/lib/email";
import { generateInvoicePdfBuffer } from "@/lib/invoice-pdf";
import type { InquiryFormData, InquirySubmission, InvoiceData } from "@/types";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const body: InquiryFormData = await request.json();

    const validationErrors = validateInquiryForm(body);
    if (validationErrors.length > 0) {
      return NextResponse.json(
        { error: validationErrors[0].message, errors: validationErrors },
        { status: 400 }
      );
    }

    const ticketId = generateTicketId();
    const invoiceNumber = generateInvoiceNumber();
    const pkg = PACKAGES.find((p) => p.id === body.selectedPackage);

    const submission: InquirySubmission = {
      ...body,
      ticketId,
      invoiceNumber,
      submittedAt: new Date().toISOString(),
      packagePrice: pkg?.price ?? null,
      packageName: pkg?.name ?? body.selectedPackage,
    };

    const invoice: InvoiceData = {
      invoiceNumber,
      ticketId,
      issueDate: formatDate(),
      clientName: body.fullName,
      clientCompany: body.companyName,
      clientEmail: body.businessEmail,
      clientPhone: body.phoneNumber,
      clientCountry: body.country,
      clientWebsite: body.websiteUrl,
      packageName: submission.packageName,
      packagePrice: submission.packagePrice,
      serviceDescription: `Cybersecurity consulting engagement — ${submission.packageName}`,
      status: "Awaiting Payment",
      securityConcern: body.securityConcern,
      additionalNotes: body.additionalNotes,
    };

    if (resend) {
      const clientEmail = clientConfirmationEmail(submission, invoice);
      const companyEmail = companyNotificationEmail(submission);
      const fromEmail = process.env.RESEND_FROM_EMAIL || "ApexWebSec <onboarding@resend.dev>";
      const pdfBuffer = generateInvoicePdfBuffer(invoice);

      await Promise.allSettled([
        resend.emails.send({
          from: fromEmail,
          to: body.businessEmail,
          subject: clientEmail.subject,
          html: clientEmail.html,
          attachments: [
            {
              filename: `${invoiceNumber}.pdf`,
              content: pdfBuffer,
            },
          ],
        }),
        resend.emails.send({
          from: fromEmail,
          to: process.env.COMPANY_NOTIFICATION_EMAIL || SITE.supportEmail,
          subject: companyEmail.subject,
          html: companyEmail.html,
          attachments: [
            {
              filename: `${invoiceNumber}.pdf`,
              content: pdfBuffer,
            },
          ],
        }),
      ]);
    }

    return NextResponse.json({ success: true, submission, invoice });
  } catch (error) {
    console.error("Inquiry submission error:", error);
    return NextResponse.json(
      { error: "Failed to process your request. Please try again." },
      { status: 500 }
    );
  }
}
