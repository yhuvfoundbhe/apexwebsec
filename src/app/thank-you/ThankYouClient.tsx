"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import InvoiceTemplate from "@/components/invoice/InvoiceTemplate";
import type { InvoiceData } from "@/types";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const ticketId = searchParams.get("ticket") || "";
  const invoiceNumber = searchParams.get("invoice") || "";

  useEffect(() => {
    const stored = sessionStorage.getItem("apexwebsec_invoice");
    if (stored) {
      try {
        setInvoice(JSON.parse(stored));
      } catch {
        // ignore parse errors
      }
    }
  }, []);

  return (
    <div className="container-custom section-padding max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-400" aria-hidden="true" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Thank You For Contacting ApexWebSec
        </h1>
        <p className="text-lg text-muted mb-8">
          Your request has been received successfully.
        </p>

        <div className="glass rounded-xl p-6 max-w-md mx-auto mb-8">
          <div className="space-y-3 text-left">
            <div className="flex justify-between">
              <span className="text-muted">Ticket ID:</span>
              <span className="font-mono font-semibold text-primary">{ticketId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Invoice Number:</span>
              <span className="font-mono font-semibold text-primary">{invoiceNumber}</span>
            </div>
          </div>
        </div>

        <p className="text-muted mb-2">
          A confirmation email has been sent to your email address.
        </p>
        <p className="text-muted mb-8">
          Our specialists will review your request and contact you within <strong className="text-foreground">24 hours</strong>.
        </p>

        <Link href="/" className="btn-primary">
          Return to Home
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </motion.div>

      {invoice && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-center mb-6">Your Invoice</h2>
          <InvoiceTemplate data={invoice} />
        </motion.div>
      )}
    </div>
  );
}

export default function ThankYouClient() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-muted">Loading...</div>}>
      <ThankYouContent />
    </Suspense>
  );
}
