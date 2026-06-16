import { jsPDF } from "jspdf";
import { SITE } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import type { InvoiceData } from "@/types";

export function generateInvoicePdfBuffer(invoice: InvoiceData): Buffer {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 20;

  // Header bar
  doc.setFillColor(10, 22, 40);
  doc.rect(0, 0, pageWidth, 38, "F");
  doc.setTextColor(0, 229, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text(SITE.name, 20, 18);
  doc.setFontSize(10);
  doc.setTextColor(148, 163, 184);
  doc.setFont("helvetica", "normal");
  doc.text(SITE.tagline, 20, 26);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("INVOICE", pageWidth - 20, 18, { align: "right" });
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(invoice.invoiceNumber, pageWidth - 20, 26, { align: "right" });

  y = 50;
  doc.setTextColor(30, 41, 59);

  // Bill to
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text("BILL TO", 20, y);
  y += 6;
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.text(invoice.clientName, 20, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  const billLines = [
    invoice.clientCompany,
    invoice.clientEmail,
    invoice.clientPhone,
    invoice.clientCountry,
    invoice.clientWebsite,
  ].filter(Boolean);
  billLines.forEach((line) => {
    doc.text(line!, 20, y);
    y += 5;
  });

  // Meta right
  let metaY = 50;
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text("Issue Date", pageWidth - 20, metaY, { align: "right" });
  metaY += 5;
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(invoice.issueDate, pageWidth - 20, metaY, { align: "right" });
  metaY += 10;
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text("Ticket ID", pageWidth - 20, metaY, { align: "right" });
  metaY += 5;
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(invoice.ticketId, pageWidth - 20, metaY, { align: "right" });
  metaY += 10;
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text("Status", pageWidth - 20, metaY, { align: "right" });
  metaY += 5;
  doc.setFontSize(10);
  doc.setTextColor(180, 83, 9);
  doc.text(invoice.status, pageWidth - 20, metaY, { align: "right" });

  y = Math.max(y, metaY) + 15;

  // Table header
  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.rect(20, y, pageWidth - 40, 10, "FD");
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.setFont("helvetica", "bold");
  doc.text("SERVICE", 22, y + 7);
  doc.text("DESCRIPTION", 70, y + 7);
  doc.text("AMOUNT", pageWidth - 22, y + 7, { align: "right" });
  y += 14;

  // Table row
  doc.setFont("helvetica", "normal");
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(10);
  doc.text(invoice.packageName, 22, y);
  const descLines = doc.splitTextToSize(invoice.serviceDescription, 80);
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(descLines, 70, y);
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.text(formatCurrency(invoice.packagePrice), pageWidth - 22, y, { align: "right" });
  y += Math.max(descLines.length * 5, 10) + 8;

  doc.line(20, y, pageWidth - 20, y);
  y += 10;

  // Totals
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text("Subtotal", pageWidth - 70, y);
  doc.text(formatCurrency(invoice.packagePrice), pageWidth - 22, y, { align: "right" });
  y += 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(0, 123, 255);
  doc.text("Total Due", pageWidth - 70, y);
  doc.text(formatCurrency(invoice.packagePrice), pageWidth - 22, y, { align: "right" });
  y += 16;

  // Notes
  if (invoice.securityConcern) {
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.setFont("helvetica", "bold");
    doc.text("SERVICE NOTES", 20, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(71, 85, 105);
    const noteLines = doc.splitTextToSize(invoice.securityConcern, pageWidth - 40);
    doc.text(noteLines, 20, y);
    y += noteLines.length * 5 + 8;
  }

  // Terms
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  const terms =
    "Payment is due upon receipt. Services commence upon payment confirmation. All engagements subject to ApexWebSec Terms of Service.";
  doc.text(doc.splitTextToSize(terms, pageWidth - 40), 20, y);
  y += 12;
  doc.text(`${SITE.name} | ${SITE.email} | ${SITE.url}`, 20, y);

  const arrayBuffer = doc.output("arraybuffer");
  return Buffer.from(arrayBuffer);
}
