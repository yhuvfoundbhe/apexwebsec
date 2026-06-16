"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccess(true);
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Subscription failed");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <p className="text-green-400 text-sm" role="status">
        Thank you for subscribing! Check your inbox for confirmation.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3" aria-label="Newsletter signup">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
        className="flex-grow form-field"
        aria-label="Email address for newsletter"
      />
      <button type="submit" disabled={loading} className="btn-primary whitespace-nowrap disabled:opacity-50">
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Subscribe"}
      </button>
      {error && <p className="text-red-400 text-xs sm:absolute sm:mt-14" role="alert">{error}</p>}
    </form>
  );
}
