import Link from "next/link";
import BrandLogo from "@/components/ui/BrandLogo";
import { Mail } from "lucide-react";
import { SITE, NAV_LINKS } from "@/lib/constants";

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/cookie-policy", label: "Cookie Policy" },
];

const serviceLinks = [
  { href: "/services#security-assessment", label: "Security Assessments" },
  { href: "/services#ddos-incident-response", label: "DDoS Response" },
  { href: "/services#website-recovery", label: "Website Recovery" },
  { href: "/services#malware-investigation", label: "Malware Investigation" },
  { href: "/services#security-hardening", label: "Security Hardening" },
  { href: "/services#enterprise-consulting", label: "Enterprise Consulting" },
];

export default function Footer() {
  return (
    <footer className="border-t border-card-border bg-[#020617]/90 backdrop-blur-sm" role="contentinfo">
      <div className="container-custom section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <BrandLogo variant="footer" className="mb-4" />
            <p className="text-sm text-muted leading-relaxed">
              {SITE.tagline}. Professional cybersecurity consulting and defensive security services for businesses worldwide.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Company</h3>
            <ul className="space-y-2">
              {NAV_LINKS.filter((l) => l.label !== "Home").map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/request-service" className="text-sm text-muted hover:text-primary transition-colors">
                  Request Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Contact</h3>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-card-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-muted hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
