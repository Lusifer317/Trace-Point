import React, { useState } from "react";
import { motion } from "framer-motion";
import { services } from "@/data/servicesData";
import { MapPin, Mail, Clock, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const requestedService = services.find(s => s.id === new URLSearchParams(window.location.search).get("service"));
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    const form = e.currentTarget;
    const formData = new FormData(form);

    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          fullName: formData.get("fullName"),
          company: formData.get("company"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          investigationType: formData.get("investigationType"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });

      const contentType = response.headers.get("content-type") ?? "";
      const result = contentType.includes("application/json")
        ? await response.json() as { ok?: boolean; error?: string }
        : null;

      if (!response.ok || result?.ok !== true) {
        throw new Error(result?.error ?? "The request could not be submitted.");
      }

      form.reset();
      setSubmitted(true);
    } catch (submissionError) {
      setError(
        submissionError instanceof Error && submissionError.name !== "TimeoutError" && submissionError.name !== "AbortError" && submissionError.name !== "TypeError"
          ? submissionError.message
          : "We could not confirm submission. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-secondary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-card/30 pointer-events-none skew-x-12 translate-x-1/4" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-5xl mx-auto bg-card/80 backdrop-blur-xl border border-border rounded-xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-5">
            
            {/* Contact Info */}
            <div className="md:col-span-2 bg-black/40 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Request a Consultation</h3>
                <p className="text-sm text-muted-foreground mb-8">Share only a brief, non-sensitive summary. We will agree a suitable channel before requesting any confidential evidence.</p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-primary mt-1" size={20} />
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">Based in</h4>
                      <p className="text-sm text-muted-foreground mt-1">Hyderabad, Telangana, India</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="text-primary" size={20} />
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">Online enquiries</h4>
                      <p className="text-sm text-muted-foreground mt-1">Use the form to discuss an engagement.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex items-center gap-3 p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <Clock className="text-primary" size={20} />
                <span className="text-sm font-medium text-foreground">Financial fraud emergency: call 1930 first</span>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-3 p-5 sm:p-8 lg:p-10">
              {submitted ? (
                <motion.div role="status"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground">Message Received</h3>
                  <p className="text-muted-foreground max-w-sm">
                    Your enquiry has been received. We will review the information and respond using the contact details you provided.
                  </p>
                  <button type="button" onClick={()=>setSubmitted(false)} className="text-primary underline">Send another enquiry</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} aria-busy={isSubmitting} className="space-y-6">
                  {requestedService && <p className="text-sm text-primary font-semibold">Enquiry about: {requestedService.title}</p>}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="fullName" className="text-sm font-medium text-foreground/80">Full Name *</label>
                        <input required id="fullName" name="fullName" type="text" autoComplete="name" maxLength={120} className="w-full bg-background/50 border border-border rounded px-4 py-2.5 text-foreground focus:outline-none focus:border-primary transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-sm font-medium text-foreground/80">Company / Firm</label>
                        <input id="company" name="company" type="text" autoComplete="organization" maxLength={160} className="w-full bg-background/50 border border-border rounded px-4 py-2.5 text-foreground focus:outline-none focus:border-primary transition-colors" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-foreground/80">Email Address *</label>
                        <input required id="email" name="email" type="email" autoComplete="email" maxLength={254} className="w-full bg-background/50 border border-border rounded px-4 py-2.5 text-foreground focus:outline-none focus:border-primary transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-foreground/80">Phone Number *</label>
                        <input required id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className="w-full bg-background/50 border border-border rounded px-4 py-2.5 text-foreground focus:outline-none focus:border-primary transition-colors" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="investigationType" className="text-sm font-medium text-foreground/80">Investigation Type</label>
                    <select defaultValue={requestedService ? (requestedService.category === "Corporate" ? "corporate" : requestedService.category === "Private" ? "private" : "cyber") : ""} id="investigationType" name="investigationType" className="w-full bg-background/50 border border-border rounded px-4 py-2.5 text-foreground focus:outline-none focus:border-primary transition-colors appearance-none">
                      <option value="" className="bg-card text-muted-foreground">Select area of concern...</option>
                      <option value="corporate" className="bg-card">Corporate Due Diligence / Fraud</option>
                      <option value="cyber" className="bg-card">Cyber Investigation / Forensics</option>
                      <option value="private" className="bg-card">Other authorized investigation</option>
                      <option value="asset" className="bg-card">Business or asset verification</option>
                      <option value="other" className="bg-card">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-foreground/80">Brief enquiry (avoid sensitive evidence)</label>
                    <textarea defaultValue={requestedService ? "Service enquiry: " + requestedService.title + "\n" : ""} id="message" name="message" rows={4} maxLength={5000} className="w-full bg-background/50 border border-border rounded px-4 py-2.5 text-foreground focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Briefly describe your requirements. Do not include passwords, OTPs, financial account details or confidential files."></textarea>
                  </div>

                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  <p className="text-xs text-muted-foreground">We use the contact details and enquiry you submit to review and respond to your request. Please do not send sensitive evidence in this form. For recent financial fraud, contact your bank and 1930 first. <a href="/privacy" className="text-primary underline">Enquiry privacy notice</a>.</p>
                  {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button disabled={isSubmitting} type="submit" className="flex-1 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded hover:bg-primary/90 transition-colors disabled:cursor-not-allowed disabled:opacity-70">
                      {isSubmitting ? "Sending…" : "Request Consultation"}
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
