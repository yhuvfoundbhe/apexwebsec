"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield, Lock, Eye, Server, AlertTriangle, CheckCircle,
  ArrowRight, Activity,
} from "lucide-react";
import NetworkBackground from "@/components/ui/NetworkBackground";
import SectionHeader from "@/components/ui/SectionHeader";
import ServiceCard from "@/components/ui/ServiceCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import TestimonialCard from "@/components/ui/TestimonialCard";
import FAQAccordion from "@/components/ui/FAQAccordion";
import CTABanner from "@/components/ui/CTABanner";
import { homeServices, whyChooseUs, stats } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { homeFaqPreview } from "@/data/faqs";

const trustIndicators = [
  { icon: Shield, label: "Enterprise Grade" },
  { icon: Lock, label: "Confidential" },
  { icon: Eye, label: "24/7 Monitoring" },
  { icon: Server, label: "Global Coverage" },
];

export default function HomeHero() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden -mt-[8.75rem] md:-mt-[9.5rem] pt-[8.75rem] md:pt-[9.5rem]">
        <NetworkBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />

        <div className="container-custom section-padding relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold uppercase tracking-widest text-primary border border-primary/30 rounded-full bg-primary/5">
                Enterprise Cybersecurity Solutions
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Enterprise Cybersecurity &{" "}
                <span className="gradient-text">Website Protection</span> Solutions
              </h1>
              <p className="text-lg md:text-xl text-muted leading-relaxed mb-8 max-w-xl">
                Protect your digital infrastructure with professional cybersecurity consulting,
                incident response guidance, security assessments, and recovery solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="/request-service" className="btn-primary">
                  Request Protection
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Schedule Consultation
                </Link>
              </div>
              <div className="flex flex-wrap gap-6">
                {trustIndicators.map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-sm text-muted">
                    <item.icon className="w-4 h-4 text-primary" aria-hidden="true" />
                    {item.label}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Dashboard Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="glass rounded-2xl p-6 gradient-border animate-float">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    <span className="text-sm font-semibold">Security Dashboard</span>
                  </div>
                  <span className="flex items-center gap-1.5 text-xs text-green-400">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    All Systems Monitored
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { label: "Threat Level", value: "Low", color: "text-green-400" },
                    { label: "Active Scans", value: "12", color: "text-primary" },
                    { label: "Blocked Attacks", value: "847", color: "text-primary" },
                    { label: "Uptime", value: "99.9%", color: "text-green-400" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/5 rounded-lg p-4">
                      <div className="text-xs text-muted mb-1">{stat.label}</div>
                      <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {[
                    { icon: CheckCircle, text: "SSL/TLS Certificate Valid", status: "ok" },
                    { icon: Shield, text: "Firewall Rules Active", status: "ok" },
                    { icon: AlertTriangle, text: "DDoS Protection Enabled", status: "ok" },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-3 text-sm">
                      <item.icon className="w-4 h-4 text-green-400" aria-hidden="true" />
                      <span className="text-muted">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding" aria-labelledby="services-heading">
        <div className="container-custom">
          <SectionHeader
            badge="Our Services"
            title="Comprehensive Security Solutions"
            subtitle="Professional cybersecurity consulting services designed to protect, assess, and recover your digital assets."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeServices.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white/[0.02]" aria-labelledby="why-heading">
        <div className="container-custom">
          <SectionHeader
            badge="Why ApexWebSec"
            title="Why Choose ApexWebSec"
            subtitle="Trusted by businesses worldwide for professional, confidential, and effective cybersecurity consulting."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="section-padding" aria-labelledby="stats-heading">
        <div className="container-custom">
          <div className="glass rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <AnimatedCounter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white/[0.02]" aria-labelledby="testimonials-heading">
        <div className="container-custom">
          <SectionHeader
            badge="Client Testimonials"
            title="Trusted by Industry Leaders"
            subtitle="See what our clients say about their experience with ApexWebSec."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="section-padding" aria-labelledby="faq-heading">
        <div className="container-custom">
          <SectionHeader
            badge="FAQ"
            title="Frequently Asked Questions"
            subtitle="Quick answers to common questions about our cybersecurity consulting services."
          />
          <div className="max-w-3xl mx-auto">
            <FAQAccordion items={homeFaqPreview} />
            <div className="text-center mt-8">
              <Link href="/faq" className="btn-secondary">
                View All FAQs
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
