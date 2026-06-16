import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Cookie Policy",
  description: `Cookie Policy for ${SITE.name}. Learn about how we use cookies and similar technologies.`,
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <article className="section-padding">
      <div className="container-custom max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Cookie Policy</h1>
        <p className="text-muted text-sm mb-8">Last updated: June 16, 2026</p>

        <div className="space-y-6 text-muted leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">1. What Are Cookies</h2>
            <p>
              Cookies are small text files placed on your device when you visit a website. They are widely used to
              make websites work efficiently and provide information to website owners.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">2. How We Use Cookies</h2>
            <p className="mb-2">{SITE.name} uses cookies for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong className="text-foreground">Essential Cookies:</strong> Required for basic website functionality and security.</li>
              <li><strong className="text-foreground">Analytics Cookies:</strong> Help us understand how visitors interact with our website to improve user experience.</li>
              <li><strong className="text-foreground">Preference Cookies:</strong> Remember your settings and preferences for future visits.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">3. Third-Party Cookies</h2>
            <p>
              We may use third-party services such as analytics providers that set their own cookies. These third
              parties have their own privacy policies governing the use of cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">4. Managing Cookies</h2>
            <p>
              You can control and manage cookies through your browser settings. Most browsers allow you to refuse
              cookies or delete existing cookies. Note that disabling cookies may affect website functionality.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">5. Contact Us</h2>
            <p>
              For questions about our use of cookies, contact us at{" "}
              <a href={`mailto:${SITE.email}`} className="text-primary hover:underline">{SITE.email}</a>.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
