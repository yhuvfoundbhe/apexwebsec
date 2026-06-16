import {
  Shield,
  Search,
  RefreshCw,
  Lock,
  Bug,
  AlertTriangle,
  Building2,
  Server,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  icon: LucideIcon;
  overview: string;
  benefits: string[];
  process: { step: string; description: string }[];
  deliverables: string[];
}

export const services: Service[] = [
  {
    id: "security-assessment",
    title: "Security Assessment",
    shortDescription:
      "Comprehensive evaluation of your digital infrastructure to identify vulnerabilities and security gaps.",
    icon: Search,
    overview:
      "Our Security Assessment service provides a thorough evaluation of your website, applications, and digital infrastructure. We identify vulnerabilities, misconfigurations, and potential attack vectors before they can be exploited by malicious actors.",
    benefits: [
      "Identify hidden vulnerabilities before attackers do",
      "Receive prioritized remediation recommendations",
      "Understand your current security posture",
      "Meet compliance and audit requirements",
      "Reduce risk of data breaches and downtime",
    ],
    process: [
      { step: "Discovery", description: "We gather information about your infrastructure, applications, and security controls." },
      { step: "Analysis", description: "Our specialists perform thorough security analysis using industry-standard methodologies." },
      { step: "Reporting", description: "You receive a detailed report with findings, risk ratings, and actionable recommendations." },
      { step: "Consultation", description: "We walk you through the results and help prioritize remediation efforts." },
    ],
    deliverables: [
      "Comprehensive security assessment report",
      "Vulnerability findings with risk ratings",
      "Prioritized remediation roadmap",
      "Executive summary for stakeholders",
      "Follow-up consultation session",
    ],
  },
  {
    id: "website-recovery",
    title: "Website Recovery Assistance",
    shortDescription:
      "Expert guidance to restore your website after security incidents, attacks, or unexpected downtime.",
    icon: RefreshCw,
    overview:
      "When your website goes down due to a cyberattack, malware infection, or infrastructure failure, every minute counts. Our Website Recovery Assistance service provides expert guidance to help you restore operations quickly and securely.",
    benefits: [
      "Rapid incident response guidance",
      "Minimize business downtime and revenue loss",
      "Secure recovery without re-infection",
      "Root cause analysis and prevention planning",
      "Post-recovery security hardening",
    ],
    process: [
      { step: "Emergency Triage", description: "We assess the situation and establish immediate containment steps." },
      { step: "Recovery Planning", description: "A structured recovery plan is developed based on your specific incident." },
      { step: "Guided Restoration", description: "Our team guides you through safe restoration procedures." },
      { step: "Verification", description: "We verify system integrity and implement preventive measures." },
    ],
    deliverables: [
      "Incident recovery action plan",
      "Step-by-step restoration guidance",
      "Integrity verification checklist",
      "Root cause analysis report",
      "Post-incident security recommendations",
    ],
  },
  {
    id: "security-hardening",
    title: "Security Hardening",
    shortDescription:
      "Strengthen your defenses with expert recommendations for infrastructure, applications, and configurations.",
    icon: Lock,
    overview:
      "Security Hardening goes beyond identifying problems — we help you implement robust defenses across your entire digital footprint. From server configurations to application settings, we ensure your systems are fortified against modern threats.",
    benefits: [
      "Reduce attack surface significantly",
      "Implement industry best practices",
      "Strengthen authentication and access controls",
      "Improve monitoring and detection capabilities",
      "Build long-term security resilience",
    ],
    process: [
      { step: "Baseline Review", description: "We evaluate your current security configuration against best practices." },
      { step: "Hardening Plan", description: "A customized hardening strategy is developed for your environment." },
      { step: "Implementation Guidance", description: "We provide detailed guidance for implementing security improvements." },
      { step: "Validation", description: "Changes are validated to ensure effectiveness without disrupting operations." },
    ],
    deliverables: [
      "Security hardening checklist",
      "Configuration recommendations",
      "Access control improvement plan",
      "Monitoring and alerting setup guide",
      "Ongoing maintenance recommendations",
    ],
  },
  {
    id: "malware-investigation",
    title: "Malware Investigation",
    shortDescription:
      "Professional investigation and cleanup guidance for malware infections, backdoors, and compromised systems.",
    icon: Bug,
    overview:
      "Malware infections can compromise sensitive data, damage your reputation, and lead to regulatory penalties. Our Malware Investigation service provides expert analysis and cleanup guidance to eliminate threats and prevent reinfection.",
    benefits: [
      "Identify all malware and backdoor presence",
      "Understand how the infection occurred",
      "Receive safe removal procedures",
      "Prevent future reinfection",
      "Protect customer and business data",
    ],
    process: [
      { step: "Detection Analysis", description: "We analyze indicators of compromise and infection vectors." },
      { step: "Scope Assessment", description: "The full extent of the infection is mapped across your systems." },
      { step: "Remediation Plan", description: "A safe, thorough cleanup procedure is developed." },
      { step: "Prevention Strategy", description: "We implement measures to prevent future infections." },
    ],
    deliverables: [
      "Malware analysis report",
      "Infection scope documentation",
      "Step-by-step cleanup guide",
      "Forensic findings summary",
      "Prevention and monitoring plan",
    ],
  },
  {
    id: "ddos-incident-response",
    title: "DDoS Incident Response Consulting",
    shortDescription:
      "Expert consulting during DDoS attacks to help mitigate impact and restore service availability.",
    icon: AlertTriangle,
    overview:
      "Distributed Denial of Service attacks can cripple your online presence within minutes. Our DDoS Incident Response Consulting provides immediate expert guidance to help you understand the attack, implement mitigation strategies, and restore normal operations.",
    benefits: [
      "Immediate expert guidance during active attacks",
      "Attack pattern analysis and classification",
      "Mitigation strategy recommendations",
      "Communication templates for stakeholders",
      "Post-attack hardening and prevention planning",
    ],
    process: [
      { step: "Attack Assessment", description: "We analyze attack vectors, volume, and impact on your services." },
      { step: "Mitigation Strategy", description: "Immediate and short-term mitigation steps are recommended." },
      { step: "Coordination", description: "We guide coordination with your hosting provider and CDN services." },
      { step: "Recovery & Prevention", description: "Post-attack analysis and long-term DDoS protection planning." },
    ],
    deliverables: [
      "DDoS incident analysis report",
      "Mitigation action plan",
      "Provider coordination guidance",
      "Attack timeline documentation",
      "DDoS protection recommendations",
    ],
  },
  {
    id: "enterprise-consulting",
    title: "Enterprise Security Consulting",
    shortDescription:
      "Strategic cybersecurity consulting for organizations requiring comprehensive security program development.",
    icon: Building2,
    overview:
      "Enterprise organizations face unique security challenges that require strategic, long-term solutions. Our Enterprise Security Consulting service provides C-level guidance, security program development, and ongoing advisory support tailored to your organization's needs.",
    benefits: [
      "Develop comprehensive security strategy",
      "Align security with business objectives",
      "Meet regulatory and compliance requirements",
      "Build security-aware organizational culture",
      "Access dedicated security expertise",
    ],
    process: [
      { step: "Strategic Assessment", description: "We evaluate your security program maturity and business requirements." },
      { step: "Program Design", description: "A tailored security program framework is developed." },
      { step: "Roadmap Development", description: "A phased implementation roadmap with clear milestones is created." },
      { step: "Ongoing Advisory", description: "Continuous guidance and program refinement as your needs evolve." },
    ],
    deliverables: [
      "Security program assessment",
      "Strategic security roadmap",
      "Policy and procedure recommendations",
      "Executive briefing materials",
      "Quarterly advisory sessions",
    ],
  },
];

export const homeServices = [
  { title: "Security Assessments", icon: Search, href: "/services#security-assessment" },
  { title: "DDoS Incident Response", icon: AlertTriangle, href: "/services#ddos-incident-response" },
  { title: "Website Recovery", icon: RefreshCw, href: "/services#website-recovery" },
  { title: "Security Hardening", icon: Lock, href: "/services#security-hardening" },
  { title: "Malware Investigation", icon: Bug, href: "/services#malware-investigation" },
  { title: "Enterprise Consulting", icon: Building2, href: "/services#enterprise-consulting" },
];

export const whyChooseUs = [
  { title: "Enterprise Expertise", description: "Our team brings decades of combined experience in enterprise cybersecurity and incident response." },
  { title: "Confidential Engagements", description: "All client engagements are handled with strict confidentiality and professional discretion." },
  { title: "Fast Response", description: "We prioritize urgent security incidents with rapid response times to minimize business impact." },
  { title: "Security-First Approach", description: "Every recommendation is grounded in proven security frameworks and industry best practices." },
  { title: "Custom Solutions", description: "No one-size-fits-all — we tailor our consulting to your specific infrastructure and needs." },
  { title: "Trusted Support", description: "Ongoing advisory support ensures your security posture continues to strengthen over time." },
];

export const stats = [
  { label: "Security Assessments", value: 2500, suffix: "+" },
  { label: "Businesses Assisted", value: 850, suffix: "+" },
  { label: "Response Rate", value: 99, suffix: "%" },
  { label: "Customer Satisfaction", value: 98, suffix: "%" },
];
