"use client";

import { useRef } from "react";
import Image from "next/image";
import { Download, Printer, Mail } from "lucide-react";
import { SITE } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import type { InvoiceData } from "@/types";

interface InvoiceTemplateProps {
  data: InvoiceData;
  showActions?: boolean;
}

export default function InvoiceTemplate({ data, showActions = true }: InvoiceTemplateProps) {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (!invoiceRef.current) return;
    const { default: html2canvas } = await import("html2canvas");
    const { default: jsPDF } = await import("jspdf");

    const canvas = await html2canvas(invoiceRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${data.invoiceNumber}.pdf`);
  };

  const handleEmailInvoice = () => {
    const subject = encodeURIComponent(`Invoice ${data.invoiceNumber} - ${SITE.name}`);
    const body = encodeURIComponent(
      `Please find your invoice details below:\n\nInvoice Number: ${data.invoiceNumber}\nTicket ID: ${data.ticketId}\nPackage: ${data.packageName}\nAmount: ${formatCurrency(data.packagePrice)}\nStatus: ${data.status}\n\nFor questions, contact ${SITE.email}`
    );
    window.location.href = `mailto:${data.clientEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div>
      {showActions && (
        <div className="no-print flex flex-col sm:flex-row flex-wrap gap-3 mb-6 justify-center px-2">
          <button type="button" onClick={handleDownloadPDF} className="btn-primary text-sm w-full sm:w-auto">
            <Download className="w-4 h-4" aria-hidden="true" />
            Download PDF
          </button>
          <button type="button" onClick={handlePrint} className="btn-secondary text-sm w-full sm:w-auto">
            <Printer className="w-4 h-4" aria-hidden="true" />
            Print Invoice
          </button>
          <button type="button" onClick={handleEmailInvoice} className="btn-secondary text-sm w-full sm:w-auto">
            <Mail className="w-4 h-4" aria-hidden="true" />
            Email Invoice
          </button>
        </div>
      )}

      <div
        id="invoice-print-area"
        ref={invoiceRef}
        className="bg-white text-gray-900 rounded-xl overflow-hidden shadow-2xl max-w-3xl mx-auto w-full"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0a1628] to-[#1a3a5c] p-5 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image src="/logo.png" alt={SITE.name} width={140} height={35} className="h-7 sm:h-8 w-auto brightness-0 invert" />
            </div>
            <div className="sm:text-right">
              <h2 className="text-xl sm:text-2xl font-bold">INVOICE</h2>
              <p className="text-xs sm:text-sm text-gray-300 mt-1 break-all">{data.invoiceNumber}</p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-8">
          {/* Meta */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Bill To</h3>
              <p className="font-semibold text-lg">{data.clientName}</p>
              <p className="text-gray-600">{data.clientCompany}</p>
              <p className="text-gray-600">{data.clientEmail}</p>
              <p className="text-gray-600">{data.clientPhone}</p>
              <p className="text-gray-600">{data.clientCountry}</p>
              {data.clientWebsite && <p className="text-gray-600">{data.clientWebsite}</p>}
            </div>
            <div className="md:text-right">
              <div className="mb-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Issue Date</h3>
                <p className="font-medium">{data.issueDate}</p>
              </div>
              <div className="mb-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Ticket ID</h3>
                <p className="font-medium">{data.ticketId}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Status</h3>
                <span className="inline-block px-3 py-1 text-sm font-semibold bg-amber-100 text-amber-800 rounded-full">
                  {data.status}
                </span>
              </div>
            </div>
          </div>

          {/* Line items */}
          <div className="overflow-x-auto -mx-4 sm:mx-0 mb-8">
          <table className="w-full min-w-[480px]" role="table">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Service</th>
                <th className="text-left py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Description</th>
                <th className="text-right py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-4 font-medium">{data.packageName}</td>
                <td className="py-4 text-gray-600 text-sm max-w-xs">{data.serviceDescription}</td>
                <td className="py-4 text-right font-semibold">{formatCurrency(data.packagePrice)}</td>
              </tr>
            </tbody>
          </table>
          </div>

          {/* Total */}
          <div className="flex justify-end mb-8">
            <div className="w-full sm:w-64">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formatCurrency(data.packagePrice)}</span>
              </div>
              <div className="flex justify-between py-3 text-lg font-bold">
                <span>Total Due</span>
                <span className="text-[#007bff]">{formatCurrency(data.packagePrice)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {data.securityConcern && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Service Notes</h3>
              <p className="text-sm text-gray-600">{data.securityConcern}</p>
              {data.additionalNotes && (
                <p className="text-sm text-gray-600 mt-2">{data.additionalNotes}</p>
              )}
            </div>
          )}

          {/* Terms */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Terms & Conditions</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Payment is due upon receipt of this invoice. Services will commence upon payment confirmation and consultation scheduling.
              All engagements are subject to ApexWebSec Terms of Service. This invoice constitutes a service request acknowledgment
              and does not guarantee immediate service delivery. Consultation will be scheduled within 24 hours of request review.
            </p>
            <div className="mt-4 text-xs text-gray-500">
              <p>{SITE.name} | {SITE.email} | {SITE.url}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
