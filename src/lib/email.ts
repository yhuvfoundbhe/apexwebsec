import { SITE } from "./constants";
import type { InquirySubmission, InvoiceData } from "@/types";
import { buildClientConfirmationEmail, buildCompanyNotificationEmail } from "@/emails/templates";
import { formatDate } from "./utils";

export function clientConfirmationEmail(
  submission: InquirySubmission,
  invoice?: InvoiceData
): { subject: string; html: string } {
  return {
    subject: `Your ${SITE.name} Order — Invoice ${submission.invoiceNumber}`,
    html: buildClientConfirmationEmail({
      ticketId: submission.ticketId,
      invoiceNumber: submission.invoiceNumber,
      packageName: submission.packageName,
      packagePrice: submission.packagePrice,
      issueDate: invoice?.issueDate ?? formatDate(),
      clientName: submission.fullName,
      clientCompany: submission.companyName,
    }),
  };
}

export function companyNotificationEmail(submission: InquirySubmission): { subject: string; html: string } {
  return {
    subject: `[NEW INQUIRY] ${submission.ticketId} - ${submission.fullName} (${submission.companyName})`,
    html: buildCompanyNotificationEmail({
      ticketId: submission.ticketId,
      invoiceNumber: submission.invoiceNumber,
      fullName: submission.fullName,
      companyName: submission.companyName,
      businessEmail: submission.businessEmail,
      phoneNumber: submission.phoneNumber,
      country: submission.country,
      websiteUrl: submission.websiteUrl,
      packageName: submission.packageName,
      contactMethod: submission.contactMethod,
      securityConcern: submission.securityConcern,
      additionalNotes: submission.additionalNotes,
    }),
  };
}
