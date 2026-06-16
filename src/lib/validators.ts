import type { InquiryFormData } from "@/types";

export interface ValidationError {
  field: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[\d\s\-+().]{7,20}$/;
const URL_REGEX = /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?$/i;

export function validateInquiryForm(data: InquiryFormData): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.fullName?.trim() || data.fullName.trim().length < 2) {
    errors.push({ field: "fullName", message: "Full name is required (min 2 characters)" });
  }

  if (!data.companyName?.trim()) {
    errors.push({ field: "companyName", message: "Company name is required" });
  }

  if (!data.businessEmail?.trim() || !EMAIL_REGEX.test(data.businessEmail)) {
    errors.push({ field: "businessEmail", message: "Valid business email is required" });
  }

  if (!data.phoneNumber?.trim() || !PHONE_REGEX.test(data.phoneNumber)) {
    errors.push({ field: "phoneNumber", message: "Valid phone number is required" });
  }

  if (!data.country?.trim()) {
    errors.push({ field: "country", message: "Country is required" });
  }

  if (data.websiteUrl?.trim() && !URL_REGEX.test(data.websiteUrl)) {
    errors.push({ field: "websiteUrl", message: "Please enter a valid website URL" });
  }

  if (!data.selectedPackage?.trim()) {
    errors.push({ field: "selectedPackage", message: "Please select a package" });
  }

  if (!data.contactMethod?.trim()) {
    errors.push({ field: "contactMethod", message: "Please select a contact method" });
  }

  if (!data.securityConcern?.trim() || data.securityConcern.trim().length < 20) {
    errors.push({
      field: "securityConcern",
      message: "Please describe your security concern (min 20 characters)",
    });
  }

  return errors;
}

export function validateContactForm(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.name?.trim()) errors.push({ field: "name", message: "Name is required" });
  if (!data.email?.trim() || !EMAIL_REGEX.test(data.email)) {
    errors.push({ field: "email", message: "Valid email is required" });
  }
  if (!data.subject?.trim()) errors.push({ field: "subject", message: "Subject is required" });
  if (!data.message?.trim() || data.message.trim().length < 10) {
    errors.push({ field: "message", message: "Message must be at least 10 characters" });
  }

  return errors;
}
