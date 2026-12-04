"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const EMAIL_FALLBACK = "mailto:toahabhuiyan@gmail.com";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          // Honeypot — hidden from humans, tempting for bots.
          company: data.get("company"),
          // Time trap: seconds since the page was opened — bots submit
          // faster than any human filling in a real message.
          elapsed: Date.now() - performance.timeOrigin,
        }),
      });

      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          body?.error ??
            "Something went wrong. Please email me directly instead.",
        );
        return;
      }

      setStatus("sent");
      setFeedback("Thanks — your message is on its way. I'll reply soon.");
      form.reset();
    } catch {
      setStatus("error");
      setFeedback("Network error. Please email me directly instead.");
    }
  }

  const inputClasses = "field";
  const labelClasses = "field-label";

  return (
    <form onSubmit={handleSubmit} noValidate={false} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClasses}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Your name"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClasses}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="you@company.com"
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={5000}
          rows={5}
          placeholder="What are you hiring for, or what are you building?"
          className={`${inputClasses} resize-y`}
        />
      </div>

      {/* Honeypot field — hidden from people, styled to attract bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      {/* Status is announced to screen readers (aria-live) and shown visually. */}
      <p
        role="status"
        aria-live="polite"
        className={`text-sm ${status === "error" ? "text-red-600 dark:text-red-400" : "text-muted-foreground"}`}
      >
        {feedback}
        {status === "error" && (
          <>
            {" "}
            <a href={EMAIL_FALLBACK} className="font-medium underline">
              {EMAIL_FALLBACK.replace("mailto:", "")}
            </a>
          </>
        )}
      </p>
    </form>
  );
}
