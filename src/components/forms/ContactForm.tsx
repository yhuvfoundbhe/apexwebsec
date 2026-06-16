"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { validateContactForm } from "@/lib/validators";
import { cn } from "@/lib/utils";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
    setSuccess(false);

    const validationErrors = validateContactForm(form);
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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");

      setSuccess(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const fieldClass = (field: string) => cn("form-field", errors[field] && "border-red-500");

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate aria-label="Contact form">
      {success && (
        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm" role="status">
          Thank you! Your message has been sent. We&apos;ll respond within 24 hours.
        </div>
      )}
      {submitError && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm" role="alert">
          {submitError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-2">Name *</label>
          <input type="text" id="contact-name" name="name" value={form.name} onChange={handleChange} className={fieldClass("name")} required />
          {errors.name && <p className="text-red-400 text-xs mt-1" role="alert">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-2">Email *</label>
          <input type="email" id="contact-email" name="email" value={form.email} onChange={handleChange} className={fieldClass("email")} required />
          {errors.email && <p className="text-red-400 text-xs mt-1" role="alert">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-sm font-medium text-foreground mb-2">Subject *</label>
        <input type="text" id="contact-subject" name="subject" value={form.subject} onChange={handleChange} className={fieldClass("subject")} required />
        {errors.subject && <p className="text-red-400 text-xs mt-1" role="alert">{errors.subject}</p>}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-2">Message *</label>
        <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} rows={5} className={fieldClass("message")} required />
        {errors.message && <p className="text-red-400 text-xs mt-1" role="alert">{errors.message}</p>}
      </div>

      <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        Send Message
      </button>
    </form>
  );
}
