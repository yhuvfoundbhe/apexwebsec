import type { Metadata } from "next";
import { Shield, Target, Eye, Heart, Handshake } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/ui/CTABanner";
import { team, timeline, coreValues } from "@/data/about";
import { whyChooseUs } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const valueIcons = [Shield, Target, Eye, Heart, Handshake];

export const metadata: Metadata = createMetadata({
  title: "About ApexWebSec",
  description:
    "Learn about ApexWebSec's mission, vision, and team of cybersecurity experts dedicated to protecting businesses worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Us"
        title="Defending Digital Infrastructure Worldwide"
        subtitle="ApexWebSec is a professional cybersecurity consulting firm dedicated to helping businesses protect, assess, and recover their digital assets."
        primaryCta={{ label: "Work With Us", href: "/request-service" }}
      />

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-8">
          <div className="glass rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-muted leading-relaxed">
              To make enterprise-grade cybersecurity consulting accessible to businesses of all sizes,
              providing expert guidance that protects digital infrastructure, minimizes risk, and enables
              organizations to operate with confidence in an increasingly hostile threat landscape.
            </p>
          </div>
          <div className="glass rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Vision</h2>
            <p className="text-muted leading-relaxed">
              To be the most trusted name in defensive cybersecurity consulting — recognized globally
              for our expertise, integrity, and unwavering commitment to protecting the digital assets
              that power modern business.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-white/[0.02]">
        <div className="container-custom">
          <SectionHeader badge="Values" title="Core Values" subtitle="The principles that guide every engagement and decision we make." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, i) => {
              const Icon = valueIcons[i] || Shield;
              return (
                <div key={value.title} className="glass rounded-xl p-6">
                  <Icon className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security Philosophy */}
      <section className="section-padding">
        <div className="container-custom max-w-3xl text-center">
          <SectionHeader
            badge="Philosophy"
            title="Security Philosophy"
            subtitle="We believe effective cybersecurity is built on proactive assessment, rapid response, and continuous improvement."
          />
          <div className="glass rounded-2xl p-8 text-left space-y-4 text-muted leading-relaxed">
            <p>
              At ApexWebSec, we approach every engagement with a defense-in-depth mindset. Security is not
              a one-time project — it is an ongoing discipline that requires vigilance, expertise, and
              adaptation to evolving threats.
            </p>
            <p>
              Our consulting methodology combines industry-standard frameworks with practical, actionable
              guidance tailored to each client&apos;s unique environment. We prioritize transparency,
              education, and empowerment — ensuring your team understands not just what to fix, but why it matters.
            </p>
            <p>
              Every recommendation we make is grounded in real-world threat intelligence and proven security
              practices. We do not sell fear — we deliver clarity, confidence, and concrete paths to a stronger
              security posture.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white/[0.02]">
        <div className="container-custom">
          <SectionHeader badge="History" title="Company Timeline" subtitle="Our journey in building trusted cybersecurity consulting services." />
          <div className="max-w-2xl mx-auto space-y-0">
            {timeline.map((item, i) => (
              <div key={item.year} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                    {item.year.slice(2)}
                  </div>
                  {i < timeline.length - 1 && (
                    <div className="w-px h-full bg-card-border min-h-[60px]" />
                  )}
                </div>
                <div className="pb-10">
                  <div className="text-sm text-primary font-semibold mb-1">{item.year}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeader badge="Team" title="Our Security Experts" subtitle="Meet the specialists behind ApexWebSec's consulting services." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="glass rounded-xl p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-primary-dark/20 flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-primary mb-3">{member.role}</p>
                <p className="text-xs text-muted leading-relaxed mb-4">{member.bio}</p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {member.expertise.map((e) => (
                    <span key={e} className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white/[0.02]">
        <div className="container-custom">
          <SectionHeader badge="Trust" title="Why Businesses Choose Us" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
