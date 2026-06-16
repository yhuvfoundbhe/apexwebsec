"use client";

import { useState } from "react";
import { buildPurchaseEmail } from "@/emails/templates";
import { PACKAGES } from "@/lib/constants";

const sample = {
  ticketId: "AWS-20260616-A7X2K",
  invoiceNumber: "INV-20260616-48291",
  packageName: "Advanced Protection",
  packagePrice: 800,
  packageDescription: "Comprehensive protection for growing digital operations.",
  packageFeatures: PACKAGES[1].features,
  issueDate: "June 16, 2026",
  clientName: "John Smith",
  clientCompany: "Acme Corporation",
};

export default function EmailPreviewClient() {
  const [active, setActive] = useState<"purchase" | "company">("purchase");

  const html = buildPurchaseEmail(sample);

  return (
    <div className="section-padding">
      <div className="container-custom max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Email Template Preview</h1>
          <p className="text-muted text-sm leading-relaxed max-w-2xl">
            Edit the purchase email HTML in <code className="text-primary">src/emails/templates.ts</code> → <code className="text-primary">buildPurchaseEmail()</code>.
            Preview changes here, then send via CLI or admin API.
          </p>
        </div>

        <div className="glass rounded-2xl overflow-hidden border border-primary/10">
          <iframe
            title="Purchase email preview"
            srcDoc={html}
            className="w-full min-h-[800px] bg-white"
            sandbox="allow-same-origin"
          />
        </div>

        <div className="mt-8 glass rounded-xl p-6 text-sm text-muted space-y-4">
          <h2 className="text-foreground font-semibold text-base">Send purchase emails</h2>

          <div>
            <p className="font-medium text-foreground mb-2">Option 1 — Command line (recommended)</p>
            <pre className="bg-black/40 rounded-lg p-4 text-xs text-primary overflow-x-auto">{`npm run send-purchase -- \\
  --email client@company.com \\
  --name "John Smith" \\
  --package advanced-protection \\
  --company "Acme Inc"`}</pre>
          </div>

          <div>
            <p className="font-medium text-foreground mb-2">Option 2 — Admin API</p>
            <pre className="bg-black/40 rounded-lg p-4 text-xs text-primary overflow-x-auto">{`curl -X POST https://apexwebsec.live/api/admin/send-purchase-email \\
  -H "Authorization: Bearer YOUR_ADMIN_SECRET" \\
  -H "Content-Type: application/json" \\
  -d '{"clientEmail":"client@company.com","clientName":"John Smith","packageId":"advanced-protection"}'`}</pre>
          </div>

          <p>Package IDs: {PACKAGES.map((p) => p.id).join(", ")}</p>
        </div>
      </div>
    </div>
  );
}
