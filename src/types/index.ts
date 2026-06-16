export interface InquiryFormData {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  country: string;
  websiteUrl: string;
  selectedPackage: string;
  contactMethod: string;
  securityConcern: string;
  additionalNotes: string;
}

export interface InquirySubmission extends InquiryFormData {
  ticketId: string;
  invoiceNumber: string;
  submittedAt: string;
  packagePrice: number | null;
  packageName: string;
}

export interface InvoiceData {
  invoiceNumber: string;
  ticketId: string;
  issueDate: string;
  clientName: string;
  clientCompany: string;
  clientEmail: string;
  clientPhone: string;
  clientCountry: string;
  clientWebsite: string;
  packageName: string;
  packagePrice: number | null;
  serviceDescription: string;
  status: "Awaiting Payment";
  securityConcern: string;
  additionalNotes: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  image?: string;
}

export interface FAQ {
  question: string;
  answer: string;
  category: string;
}
