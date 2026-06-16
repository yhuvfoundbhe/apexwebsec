import type { FAQ } from "@/types";

export const faqs: FAQ[] = [
  {
    category: "General",
    question: "What services does ApexWebSec provide?",
    answer:
      "ApexWebSec provides enterprise cybersecurity consulting services including security assessments, DDoS incident response consulting, website recovery assistance, malware investigation, security hardening, and ongoing security support plans. All services are delivered as professional consulting engagements.",
  },
  {
    category: "General",
    question: "How quickly can you respond to a security emergency?",
    answer:
      "For urgent security incidents, we prioritize rapid response. Enterprise and Advanced Protection clients receive priority support with initial response typically within 2-4 hours. All inquiries receive a response within 24 hours.",
  },
  {
    category: "General",
    question: "Do you provide hands-on technical remediation?",
    answer:
      "ApexWebSec provides expert consulting, guidance, and strategic recommendations. We work alongside your internal team or IT partners to implement security improvements. Our role is advisory — we empower your team with the knowledge and plans needed for effective remediation.",
  },
  {
    category: "Services",
    question: "What is included in a Security Assessment?",
    answer:
      "Our Security Assessment includes a comprehensive review of your digital infrastructure, vulnerability identification, risk rating of findings, prioritized remediation recommendations, a detailed report, and a follow-up consultation session to discuss results.",
  },
  {
    category: "Services",
    question: "How does DDoS Incident Response Consulting work?",
    answer:
      "During an active DDoS attack, our specialists analyze the attack pattern, recommend immediate mitigation strategies, guide coordination with your hosting provider and CDN, and develop a post-attack protection plan. We provide expert guidance throughout the incident lifecycle.",
  },
  {
    category: "Services",
    question: "Can you help recover a hacked or compromised website?",
    answer:
      "Yes. Our Website Recovery Assistance and Malware Investigation services provide structured guidance for safely restoring compromised websites. We help identify the infection scope, develop cleanup procedures, and implement measures to prevent reinfection.",
  },
  {
    category: "Pricing",
    question: "What payment methods do you accept?",
    answer:
      "We accept major credit cards, bank transfers, and wire transfers for enterprise engagements. Payment terms and methods are confirmed during the consultation process. Invoices are generated upon service request submission.",
  },
  {
    category: "Pricing",
    question: "Can I upgrade my service package later?",
    answer:
      "Absolutely. Many clients start with a Basic or Advanced Protection package and upgrade as their security needs evolve. We can seamlessly transition you to a higher tier with credit applied for previous engagements.",
  },
  {
    category: "Pricing",
    question: "Do you offer custom enterprise packages?",
    answer:
      "Yes. Our Custom Enterprise Solution is designed for organizations with unique requirements. Contact us to discuss your specific needs, and we'll develop a tailored engagement scope and pricing.",
  },
  {
    category: "Process",
    question: "What happens after I submit a service request?",
    answer:
      "Upon submission, you'll receive a confirmation email with your Ticket ID and Invoice Number. Our security specialists review your request and contact you within 24 hours to schedule a consultation and discuss your specific security needs.",
  },
  {
    category: "Process",
    question: "How long does a typical engagement take?",
    answer:
      "Engagement duration varies by service and package. Basic assessments typically complete within 3-5 business days. Advanced and Enterprise engagements may span 1-4 weeks depending on scope. Timeline details are provided during your consultation.",
  },
  {
    category: "Process",
    question: "Is my information kept confidential?",
    answer:
      "Absolutely. All client information and engagement details are treated with strict confidentiality. We follow industry-standard practices for data protection and can provide NDAs for enterprise clients upon request.",
  },
  {
    category: "Technical",
    question: "What types of infrastructure do you assess?",
    answer:
      "We assess websites, web applications, cloud infrastructure, hosting environments, CDN configurations, DNS settings, SSL/TLS implementations, and general network security postures across various platforms and technologies.",
  },
  {
    category: "Technical",
    question: "Do you work with all hosting providers?",
    answer:
      "Yes. Our consulting is platform-agnostic. We work with clients on shared hosting, VPS, dedicated servers, cloud platforms (AWS, Azure, GCP), and CDN services regardless of provider.",
  },
  {
    category: "Technical",
    question: "What security frameworks do you follow?",
    answer:
      "Our assessments and recommendations align with recognized frameworks including NIST Cybersecurity Framework, OWASP guidelines, CIS Controls, and industry-specific compliance requirements such as PCI DSS and GDPR where applicable.",
  },
];

export const homeFaqPreview = faqs.slice(0, 5);
