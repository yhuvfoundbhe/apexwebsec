import { SITE, PACKAGES } from "@/lib/constants";

function formatPrice(price: number | null): string {
  if (price === null) return "Custom Quote";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(price);
}

function featureRow(feature: string): string {
  return `
    <tr>
      <td style="padding:8px 0;vertical-align:top;width:24px;">
        <span style="display:inline-block;width:18px;height:18px;background:#e0f7ff;border-radius:50%;text-align:center;line-height:18px;font-size:11px;color:#007bff;">✓</span>
      </td>
      <td style="padding:8px 0;font-size:14px;color:#334155;line-height:1.5;">${feature}</td>
    </tr>`;
}

export interface PurchaseEmailVars {
  ticketId: string;
  invoiceNumber: string;
  packageName: string;
  packagePrice: number | null;
  packageDescription: string;
  packageFeatures: readonly string[];
  issueDate: string;
  clientName: string;
  clientCompany?: string;
  customMessage?: string;
}

export function buildPurchaseEmail(vars: PurchaseEmailVars): string {
  const priceLabel = formatPrice(vars.packagePrice);
  const featuresHtml = vars.packageFeatures.map(featureRow).join("");
  const message =
    vars.customMessage ||
    `Thank you for selecting the <strong style="color:#0a1628;">${vars.packageName}</strong> package. Your cybersecurity engagement is ready to be scheduled upon payment confirmation.`;

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Your ${SITE.name} Purchase — ${vars.invoiceNumber}</title>
  <!--[if mso]><style>table{border-collapse:collapse;}td{font-family:Arial,sans-serif;}</style><![endif]-->
</head>
<body style="margin:0;padding:0;background:#eef2f7;font-family:'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#eef2f7;">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;">

          <!-- Top accent -->
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,#00e5ff,#007bff,#00e5ff);border-radius:4px 4px 0 0;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#0a1628 0%,#122a44 50%,#1a3a5c 100%);padding:40px 36px;text-align:center;">
              <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#00e5ff;">Order Confirmation</p>
              <h1 style="margin:0;font-size:28px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">${SITE.name}</h1>
              <p style="margin:10px 0 0;font-size:13px;color:#94a3b8;letter-spacing:1px;text-transform:uppercase;">${SITE.tagline}</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#ffffff;padding:40px 36px;border-left:1px solid #e2e8f0;border-right:1px solid #e2e8f0;">

              <p style="margin:0 0 6px;font-size:13px;color:#64748b;text-transform:uppercase;letter-spacing:1px;font-weight:600;">Hello ${vars.clientName},</p>
              <h2 style="margin:0 0 20px;font-size:24px;font-weight:700;color:#0a1628;line-height:1.3;">Your Security Package Is Ready</h2>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.75;color:#475569;">${message}</p>

              <!-- Order summary card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:linear-gradient(135deg,#f8fafc,#f1f5f9);border:1px solid #e2e8f0;border-radius:12px;margin-bottom:28px;">
                <tr>
                  <td style="padding:28px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding-bottom:16px;border-bottom:1px solid #e2e8f0;">
                          <p style="margin:0;font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:1px;">Selected Package</p>
                          <p style="margin:6px 0 0;font-size:20px;font-weight:700;color:#0a1628;">${vars.packageName}</p>
                          <p style="margin:4px 0 0;font-size:13px;color:#64748b;">${vars.packageDescription}</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding-top:16px;">
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td style="padding:5px 0;font-size:13px;color:#64748b;font-weight:600;width:130px;">Invoice</td>
                              <td style="padding:5px 0;font-size:14px;color:#0a1628;font-family:'Courier New',monospace;font-weight:700;">${vars.invoiceNumber}</td>
                            </tr>
                            <tr>
                              <td style="padding:5px 0;font-size:13px;color:#64748b;font-weight:600;">Ticket ID</td>
                              <td style="padding:5px 0;font-size:14px;color:#0a1628;font-family:'Courier New',monospace;font-weight:700;">${vars.ticketId}</td>
                            </tr>
                            <tr>
                              <td style="padding:5px 0;font-size:13px;color:#64748b;font-weight:600;">Issue Date</td>
                              <td style="padding:5px 0;font-size:14px;color:#0a1628;">${vars.issueDate}</td>
                            </tr>
                            <tr>
                              <td style="padding:5px 0;font-size:13px;color:#64748b;font-weight:600;">Status</td>
                              <td style="padding:5px 0;">
                                <span style="display:inline-block;padding:4px 12px;background:#fef3c7;color:#b45309;font-size:12px;font-weight:700;border-radius:20px;text-transform:uppercase;letter-spacing:0.5px;">Awaiting Payment</span>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:12px 0 5px;font-size:13px;color:#64748b;font-weight:600;vertical-align:top;">Total Due</td>
                              <td style="padding:12px 0 5px;font-size:28px;font-weight:800;color:#007bff;letter-spacing:-0.5px;">${priceLabel}</td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Package features -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:28px;">
                <tr>
                  <td>
                    <p style="margin:0 0 12px;font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:1px;">Package Includes</p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      ${featuresHtml}
                    </table>
                  </td>
                </tr>
              </table>

              <!-- CTA -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:28px;">
                <tr>
                  <td align="center">
                    <a href="mailto:${SITE.email}?subject=Payment%20for%20${vars.invoiceNumber}" style="display:inline-block;padding:16px 40px;background:linear-gradient(135deg,#00e5ff,#007bff);color:#0a1628;font-size:15px;font-weight:700;text-decoration:none;border-radius:8px;letter-spacing:0.3px;">Confirm Payment &amp; Schedule</a>
                  </td>
                </tr>
              </table>

              <!-- Attachment notice -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="margin:0;font-size:13px;color:#166534;line-height:1.6;">
                      <strong>📎 Invoice Attached</strong> — A PDF copy of invoice <strong>${vars.invoiceNumber}</strong> is attached to this email for your records.
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin:28px 0 0;font-size:14px;line-height:1.7;color:#64748b;">
                Our security specialists will contact you within <strong style="color:#0a1628;">24 hours</strong> of payment confirmation to schedule your consultation.
                ${vars.clientCompany ? `<br><br>Company on file: <strong style="color:#0a1628;">${vars.clientCompany}</strong>` : ""}
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#0a1628;padding:32px 36px;border-radius:0 0 12px 12px;text-align:center;">
              <p style="margin:0 0 12px;font-size:14px;font-weight:600;color:#ffffff;">${SITE.name}</p>
              <p style="margin:0 0 16px;font-size:12px;color:#64748b;line-height:1.8;">
                <a href="mailto:${SITE.email}" style="color:#00e5ff;text-decoration:none;">${SITE.email}</a><br>
                <a href="${SITE.url}" style="color:#00e5ff;text-decoration:none;">${SITE.url}</a>
              </p>
              <p style="margin:0;font-size:11px;color:#475569;line-height:1.6;">
                This is an official purchase confirmation from ${SITE.name}.<br>
                Please retain this email and attached invoice for your records.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildClientConfirmationEmail(vars: {
  ticketId: string;
  invoiceNumber: string;
  packageName: string;
  packagePrice: number | null;
  issueDate: string;
  clientName: string;
  clientCompany?: string;
}): string {
  const pkg = PACKAGES.find((p) => p.name === vars.packageName);
  return buildPurchaseEmail({
    ...vars,
    packageDescription: pkg?.description ?? "Professional cybersecurity consulting engagement.",
    packageFeatures: pkg?.features ?? ["Expert security consultation", "Detailed assessment report", "Priority support"],
  });
}

export function buildCompanyNotificationEmail(vars: {
  ticketId: string;
  invoiceNumber: string;
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  country: string;
  websiteUrl: string;
  packageName: string;
  contactMethod: string;
  securityConcern: string;
  additionalNotes: string;
}): string {
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 12px;font-size:13px;color:#64748b;font-weight:600;border-bottom:1px solid #e2e8f0;width:160px;vertical-align:top;">${label}</td>
      <td style="padding:10px 12px;font-size:14px;color:#0a1628;border-bottom:1px solid #e2e8f0;vertical-align:top;">${value}</td>
    </tr>`;

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:'Segoe UI',Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f1f5f9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
          <tr>
            <td style="background:linear-gradient(135deg,#0a1628,#1a3a5c);padding:24px 28px;">
              <h1 style="margin:0;font-size:20px;color:#00e5ff;">New Service Request</h1>
              <p style="margin:6px 0 0;font-size:13px;color:#94a3b8;">${vars.ticketId}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                ${row("Invoice #", vars.invoiceNumber)}
                ${row("Name", vars.fullName)}
                ${row("Company", vars.companyName)}
                ${row("Email", vars.businessEmail)}
                ${row("Phone", vars.phoneNumber)}
                ${row("Country", vars.country)}
                ${row("Website", vars.websiteUrl || "N/A")}
                ${row("Package", vars.packageName)}
                ${row("Contact Method", vars.contactMethod)}
                ${row("Security Concern", vars.securityConcern)}
                ${row("Additional Notes", vars.additionalNotes || "None")}
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}