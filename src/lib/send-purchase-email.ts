import { Resend } from "resend";
import { PACKAGES, SITE } from "@/lib/constants";
import { buildPurchaseEmail } from "@/emails/templates";
import { generateTicketId, generateInvoiceNumber, formatDate } from "@/lib/utils";
import { generateInvoicePdfBuffer } from "@/lib/invoice-pdf";
import type { InvoiceData } from "@/types";

export interface SendPurchaseEmailInput {
  clientEmail: string;
  clientName: string;
  packageId: string;
  clientCompany?: string;
  clientPhone?: string;
  clientCountry?: string;
  clientWebsite?: string;
  notes?: string;
  ticketId?: string;
  invoiceNumber?: string;
  customMessage?: string;
  notifyCompany?: boolean;
}

export interface SendPurchaseEmailResult {
  success: boolean;
  ticketId: string;
  invoiceNumber: string;
  packageName: string;
  sentTo: string;
  error?: string;
}

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not set. Add it to .env.local");
  }
  return new Resend(apiKey);
}

export async function sendPurchaseEmail(
  input: SendPurchaseEmailInput
): Promise<SendPurchaseEmailResult> {
  const pkg = PACKAGES.find((p) => p.id === input.packageId);
  if (!pkg) {
    throw new Error(
      `Invalid package "${input.packageId}". Valid: ${PACKAGES.map((p) => p.id).join(", ")}`
    );
  }

  const ticketId = input.ticketId ?? generateTicketId();
  const invoiceNumber = input.invoiceNumber ?? generateInvoiceNumber();
  const issueDate = formatDate();

  const invoice: InvoiceData = {
    invoiceNumber,
    ticketId,
    issueDate,
    clientName: input.clientName,
    clientCompany: input.clientCompany ?? "",
    clientEmail: input.clientEmail,
    clientPhone: input.clientPhone ?? "",
    clientCountry: input.clientCountry ?? "",
    clientWebsite: input.clientWebsite ?? "",
    packageName: pkg.name,
    packagePrice: pkg.price,
    serviceDescription: `Cybersecurity consulting engagement — ${pkg.name}`,
    status: "Awaiting Payment",
    securityConcern: input.notes ?? `Manual purchase email — ${pkg.name}`,
    additionalNotes: input.notes ?? "",
  };

  const html = buildPurchaseEmail({
    ticketId,
    invoiceNumber,
    packageName: pkg.name,
    packagePrice: pkg.price,
    packageDescription: pkg.description,
    packageFeatures: pkg.features,
    issueDate,
    clientName: input.clientName,
    clientCompany: input.clientCompany,
    customMessage: input.customMessage,
  });

  const subject = `Your ${SITE.name} Purchase — ${pkg.name} | Invoice ${invoiceNumber}`;
  const pdfBuffer = generateInvoicePdfBuffer(invoice);
  const fromEmail = process.env.RESEND_FROM_EMAIL || `ApexWebSec <${SITE.email}>`;

  const resend = getResend();

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: input.clientEmail,
    subject,
    html,
    attachments: [{ filename: `${invoiceNumber}.pdf`, content: pdfBuffer }],
  });

  if (error) {
    return {
      success: false,
      ticketId,
      invoiceNumber,
      packageName: pkg.name,
      sentTo: input.clientEmail,
      error: error.message,
    };
  }

  if (input.notifyCompany !== false) {
    const companyTo = process.env.COMPANY_NOTIFICATION_EMAIL || SITE.supportEmail;
    await resend.emails.send({
      from: fromEmail,
      to: companyTo,
      subject: `[MANUAL SEND] ${invoiceNumber} → ${input.clientName} (${pkg.name})`,
      html: `<p>Purchase email manually sent to <strong>${input.clientEmail}</strong></p>
             <p>Package: ${pkg.name}<br>Invoice: ${invoiceNumber}<br>Ticket: ${ticketId}</p>`,
      attachments: [{ filename: `${invoiceNumber}.pdf`, content: pdfBuffer }],
    });
  }

  return {
    success: true,
    ticketId,
    invoiceNumber,
    packageName: pkg.name,
    sentTo: input.clientEmail,
  };
}
