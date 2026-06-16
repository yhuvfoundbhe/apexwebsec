"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Send } from "lucide-react";
import { PACKAGES, CONTACT_METHODS } from "@/lib/constants";
import { validateInquiryForm } from "@/lib/validators";
import FormSelect from "@/components/ui/FormSelect";
import { cn } from "@/lib/utils";
import type { InquiryFormData } from "@/types";

interface RequestServiceFormProps {
  defaultPackage?: string;
}

const initialForm: InquiryFormData = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  phoneNumber: "",
  country: "",
  websiteUrl: "",
  selectedPackage: "",
  contactMethod: "",
  securityConcern: "",
  additionalNotes: "",
};

export default function RequestServiceForm({ defaultPackage }: RequestServiceFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<InquiryFormData>({
    ...initialForm,
    selectedPackage: defaultPackage || "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    const validationErrors = validateInquiryForm(form);
    if (validationErrors.length > 0) {
      const errorMap: Record<string, string> = {};
      validationErrors.forEach((err) => {
        errorMap[err.field] = err.message;
      });
      setErrors(errorMap);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/submit-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Submission failed");
      }

      sessionStorage.setItem("apexwebsec_submission", JSON.stringify(data.submission));
      sessionStorage.setItem("apexwebsec_invoice", JSON.stringify(data.invoice));

      router.push(
        `/thank-you?ticket=${data.submission.ticketId}&invoice=${data.submission.invoiceNumber}`
      );
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fieldClass = (field: string) =>
    cn("form-field", errors[field] && "border-red-500");

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate aria-label="Request service form">
      {submitError && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm" role="alert">
          {submitError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-foreground mb-2">
            Full Name <span className="text-primary">*</span>
          </label>
          <input type="text" id="fullName" name="fullName" value={form.fullName} onChange={handleChange} className={fieldClass("fullName")} placeholder="John Smith" required aria-required="true" aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined} />
          {errors.fullName && <p id="fullName-error" className="text-red-400 text-xs mt-1" role="alert">{errors.fullName}</p>}
        </div>
        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-foreground mb-2">
            Company Name <span className="text-primary">*</span>
          </label>
          <input type="text" id="companyName" name="companyName" value={form.companyName} onChange={handleChange} className={fieldClass("companyName")} placeholder="Acme Corporation" required aria-required="true" />
          {errors.companyName && <p className="text-red-400 text-xs mt-1" role="alert">{errors.companyName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="businessEmail" className="block text-sm font-medium text-foreground mb-2">
            Business Email <span className="text-primary">*</span>
          </label>
          <input type="email" id="businessEmail" name="businessEmail" value={form.businessEmail} onChange={handleChange} className={fieldClass("businessEmail")} placeholder="john@company.com" required aria-required="true" />
          {errors.businessEmail && <p className="text-red-400 text-xs mt-1" role="alert">{errors.businessEmail}</p>}
        </div>
        <div>
          <label htmlFor="phoneNumber" className="block text-sm font-medium text-foreground mb-2">
            Phone Number <span className="text-primary">*</span>
          </label>
          <input type="tel" id="phoneNumber" name="phoneNumber" value={form.phoneNumber} onChange={handleChange} className={fieldClass("phoneNumber")} placeholder="+1 (555) 000-0000" required aria-required="true" />
          {errors.phoneNumber && <p className="text-red-400 text-xs mt-1" role="alert">{errors.phoneNumber}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="country" className="block text-sm font-medium text-foreground mb-2">
            Country <span className="text-primary">*</span>
          </label>
          <input type="text" id="country" name="country" value={form.country} onChange={handleChange} className={fieldClass("country")} placeholder="United States" required aria-required="true" />
          {errors.country && <p className="text-red-400 text-xs mt-1" role="alert">{errors.country}</p>}
        </div>
        <div>
          <label htmlFor="websiteUrl" className="block text-sm font-medium text-foreground mb-2">
            Website URL
          </label>
          <input type="url" id="websiteUrl" name="websiteUrl" value={form.websiteUrl} onChange={handleChange} className={fieldClass("websiteUrl")} placeholder="https://yourcompany.com" />
          {errors.websiteUrl && <p className="text-red-400 text-xs mt-1" role="alert">{errors.websiteUrl}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="selectedPackage" className="block text-sm font-medium text-foreground mb-2">
            Selected Package <span className="text-primary">*</span>
          </label>
          <FormSelect
            id="selectedPackage"
            name="selectedPackage"
            value={form.selectedPackage}
            onChange={(val) => {
              setForm((prev) => ({ ...prev, selectedPackage: val }));
              if (errors.selectedPackage) {
                setErrors((prev) => {
                  const next = { ...prev };
                  delete next.selectedPackage;
                  return next;
                });
              }
            }}
            placeholder="Select a package"
            options={PACKAGES.map((pkg) => ({
              value: pkg.id,
              label: `${pkg.name} — ${pkg.priceLabel}`,
            }))}
            error={errors.selectedPackage}
            required
          />
        </div>
        <div>
          <label htmlFor="contactMethod" className="block text-sm font-medium text-foreground mb-2">
            Preferred Contact Method <span className="text-primary">*</span>
          </label>
          <FormSelect
            id="contactMethod"
            name="contactMethod"
            value={form.contactMethod}
            onChange={(val) => {
              setForm((prev) => ({ ...prev, contactMethod: val }));
              if (errors.contactMethod) {
                setErrors((prev) => {
                  const next = { ...prev };
                  delete next.contactMethod;
                  return next;
                });
              }
            }}
            placeholder="Select contact method"
            options={CONTACT_METHODS.map((method) => ({ value: method, label: method }))}
            error={errors.contactMethod}
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="securityConcern" className="block text-sm font-medium text-foreground mb-2">
          Description of Security Concern <span className="text-primary">*</span>
        </label>
        <textarea id="securityConcern" name="securityConcern" value={form.securityConcern} onChange={handleChange} rows={4} className={fieldClass("securityConcern")} placeholder="Please describe your security concern or the services you need..." required aria-required="true" />
        {errors.securityConcern && <p className="text-red-400 text-xs mt-1" role="alert">{errors.securityConcern}</p>}
      </div>

      <div>
        <label htmlFor="additionalNotes" className="block text-sm font-medium text-foreground mb-2">
          Additional Notes
        </label>
        <textarea id="additionalNotes" name="additionalNotes" value={form.additionalNotes} onChange={handleChange} rows={3} className={fieldClass("additionalNotes")} placeholder="Any additional information you'd like to share..." />
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed">
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            Submit Request
          </>
        )}
      </button>
    </form>
  );
}
