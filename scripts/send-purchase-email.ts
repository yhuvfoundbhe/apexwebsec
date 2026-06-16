/**
 * CLI: Send a professional purchase email with PDF invoice attached.
 *
 * Usage:
 *   npm run send-purchase -- --email client@company.com --name "John Smith" --package advanced-protection
 *   npm run send-purchase -- --email client@company.com --name "John Smith" --package basic-protection --company "Acme Inc"
 *   npm run send-purchase -- --help
 */

import { readFileSync, existsSync } from "fs";
import { resolve } from "path";
import { sendPurchaseEmail } from "../src/lib/send-purchase-email";
import { PACKAGES } from "../src/lib/constants";

function loadEnv() {
  const envPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) return;
  const content = readFileSync(envPath, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

function printHelp() {
  console.log(`
ApexWebSec — Send Purchase Email
=================================

Sends a professional HTML purchase email with PDF invoice attached.

Required:
  --email, -e       Client email address
  --name, -n        Client full name
  --package, -p     Package ID

Optional:
  --company, -c     Company name
  --phone           Phone number
  --country         Country
  --website         Website URL
  --notes           Additional notes for invoice
  --no-notify       Skip company notification copy

Package IDs:
${PACKAGES.map((p) => `  ${p.id.padEnd(22)} ${p.name} (${p.priceLabel})`).join("\n")}

Examples:
  npm run send-purchase -- -e john@acme.com -n "John Smith" -p advanced-protection
  npm run send-purchase -- --email john@acme.com --name "John Smith" --package enterprise-security --company "Acme Corp"

Requires RESEND_API_KEY in .env.local
`);
}

function parseArgs(argv: string[]) {
  const args: Record<string, string | boolean> = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = argv[i + 1];
    const set = (key: string, value: string) => {
      args[key] = value;
    };

    switch (arg) {
      case "--help":
      case "-h":
        args.help = true;
        break;
      case "--email":
      case "-e":
        set("email", next);
        i++;
        break;
      case "--name":
      case "-n":
        set("name", next);
        i++;
        break;
      case "--package":
      case "-p":
        set("package", next);
        i++;
        break;
      case "--company":
      case "-c":
        set("company", next);
        i++;
        break;
      case "--phone":
        set("phone", next);
        i++;
        break;
      case "--country":
        set("country", next);
        i++;
        break;
      case "--website":
        set("website", next);
        i++;
        break;
      case "--notes":
        set("notes", next);
        i++;
        break;
      case "--no-notify":
        args.noNotify = true;
        break;
    }
  }
  return args;
}

async function main() {
  loadEnv();
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    printHelp();
    process.exit(0);
  }

  const email = args.email as string | undefined;
  const name = args.name as string | undefined;
  const packageId = args.package as string | undefined;

  if (!email || !name || !packageId) {
    console.error("Error: --email, --name, and --package are required.\n");
    printHelp();
    process.exit(1);
  }

  console.log("\nSending purchase email...");
  console.log(`  To:      ${email}`);
  console.log(`  Name:    ${name}`);
  console.log(`  Package: ${packageId}\n`);

  try {
    const result = await sendPurchaseEmail({
      clientEmail: email,
      clientName: name,
      packageId,
      clientCompany: args.company as string | undefined,
      clientPhone: args.phone as string | undefined,
      clientCountry: args.country as string | undefined,
      clientWebsite: args.website as string | undefined,
      notes: args.notes as string | undefined,
      notifyCompany: !args.noNotify,
    });

    if (!result.success) {
      console.error(`Failed: ${result.error}`);
      process.exit(1);
    }

    console.log("✓ Email sent successfully!");
    console.log(`  Invoice:  ${result.invoiceNumber}`);
    console.log(`  Ticket:   ${result.ticketId}`);
    console.log(`  Package:  ${result.packageName}`);
    console.log(`  Sent to:  ${result.sentTo}\n`);
  } catch (err) {
    console.error("Error:", err instanceof Error ? err.message : err);
    process.exit(1);
  }
}

main();
