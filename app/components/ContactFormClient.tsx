"use client";

import { useState } from "react";
import { contact } from "../data";

const TOPICS = [
  "EdTech / LMS System",
  "AI / RAG & Bot Pipeline",
  "Full-Stack Product Build",
  "Audio / Studio Session",
  "Technical Advisory",
];

type DispatchResult = {
  mode: "server-sent" | "client-dispatch";
  to: string;
  mailtoUrl?: string;
  gmailUrl?: string;
  fullText?: string;
};

export default function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("EdTech / LMS System");
  const [preferredSlot, setPreferredSlot] = useState("Flexible · Weekdays (EAT / UTC+3)");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DispatchResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, preferredSlot, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not prepare inquiry.");
        setSubmitting(false);
        return;
      }

      setResult(data);
      setSubmitting(false);
      if (data.mode === "client-dispatch" && data.mailtoUrl) {
        window.location.href = data.mailtoUrl;
      }
    } catch {
      setError("Network error while sending inquiry.");
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.fullText) return;
    try {
      await navigator.clipboard.writeText(result.fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  if (result) {
    return (
      <div className="border border-line bg-surface p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5 font-mono text-xs text-amber">
          <span className="h-4 w-[2px] bg-amber" aria-hidden="true" />
          <span>
            {result.mode === "server-sent"
              ? "INQUIRY DELIVERED"
              : "EMAIL INQUIRY READY TO FIRE"}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted">
          {result.mode === "server-sent"
            ? `Delivered straight to ${result.to}. Expect a direct reply soon.`
            : `Your default mail client was launched with your inquiry to ${result.to}. You can also open Gmail or copy the message directly:`}
        </p>
        {result.mode === "client-dispatch" && (
          <div className="flex flex-wrap gap-3">
            {result.gmailUrl && (
              <a
                href={result.gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-amber bg-amber px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-base hover:opacity-90"
              >
                Open in Gmail ↗
              </a>
            )}
            {result.mailtoUrl && (
              <a
                href={result.mailtoUrl}
                className="border border-line bg-base px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-text hover:border-amber"
              >
                Mail App
              </a>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="cursor-pointer border border-line bg-base px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-muted hover:border-amber hover:text-text"
            >
              {copied ? "Copied ✓" : "Copy Text"}
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => setResult(null)}
          className="cursor-pointer font-mono text-xs text-muted hover:text-amber"
        >
          ← Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-line bg-surface p-6 sm:p-8 space-y-5"
    >
      <div className="flex items-center justify-between border-b border-line pb-4">
        <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text">
          <span className="h-3.5 w-[2px] bg-amber" aria-hidden="true" />
          Direct Dispatch Form
        </span>
        <span className="font-mono text-[11px] text-muted">{contact.email}</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted">
            Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name or organization"
            className="w-full border border-line bg-base px-3 py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-amber focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted">
            Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full border border-line bg-base px-3 py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-amber focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted">
          Scope
        </label>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`cursor-pointer border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                topic === t
                  ? "border-amber bg-amber/15 text-amber"
                  : "border-line bg-base text-muted hover:text-text"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted">
          Preferred Call Slot / Timeline
        </label>
        <input
          type="text"
          value={preferredSlot}
          onChange={(e) => setPreferredSlot(e.target.value)}
          className="w-full border border-line bg-base px-3 py-2.5 font-mono text-xs text-text focus:border-amber focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted">
          Project Brief *
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What are we shipping together?"
          className="w-full resize-none border border-line bg-base px-3 py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-amber focus:outline-none"
        />
      </div>

      {error && (
        <p className="border border-red-500/40 bg-red-500/10 px-3 py-2 font-mono text-xs text-red-400">
          {error}
        </p>
      )}

      <div className="flex items-center justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="cursor-pointer border border-amber bg-amber px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-base transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {submitting ? "Sending..." : "Fire Email Inquiry →"}
        </button>
      </div>
    </form>
  );
}
