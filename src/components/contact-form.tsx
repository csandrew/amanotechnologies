"use client";

import { FormEvent, useState } from "react";

type FormStatus = { kind: "idle" | "error" | "info" | "success"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>({ kind: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus({ kind: "error", message: "Please complete the required fields." });
      return;
    }
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    if (!endpoint) {
      setStatus({
        kind: "info",
        message:
          "Your details passed validation. No data was sent because a form service has not been configured.",
      });
      return;
    }

    setStatus({ kind: "info", message: "Sending your enquiry..." });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(`Form service returned ${response.status}`);
      setStatus({
        kind: "success",
        message: "Thank you. We have received your enquiry and will be in touch.",
      });
      form.reset();
    } catch {
      setStatus({
        kind: "error",
        message: "Your enquiry could not be sent. Please try again or contact us through the listed channels.",
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label>
          Full name *
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Company / organisation
          <input name="company" type="text" autoComplete="organization" />
        </label>
        <label>
          Email address *
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Phone or WhatsApp
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          Service required *
          <select name="service" required defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Web & mobile app development</option>
            <option>M-Pesa and payment integration</option>
            <option>Custom software development</option>
            <option>Business management systems</option>
            <option>AI and automation</option>
            <option>Hosting and business email</option>
            <option>SEO and online visibility</option>
            <option>Support and security</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label>
          Estimated budget
          <select name="budget" defaultValue="">
            <option value="">Select a range</option>
            <option>Under KES 35,000</option>
            <option>KES 35,000 - 65,000</option>
            <option>KES 65,000 - 150,000</option>
            <option>KES 150,000 - 250,000</option>
            <option>KES 250,000+</option>
            <option>To be discussed</option>
          </select>
        </label>
      </div>
      <label>
        Project description *
        <textarea name="message" rows={6} required placeholder="Tell us about your goals, current challenge and ideal outcome." />
      </label>
      <label className="consent-label">
        <input name="consent" type="checkbox" required />
        <span>I consent to AMANO Technologies using my details to respond to this enquiry. *</span>
      </label>
      <button type="submit" className="button-primary">Send enquiry</button>
    
      {status.message && (
        <p role="status" className={`form-status form-status-${status.kind}`}>{status.message}</p>
      )}
    </form>
  );
}
