"use client";

import { useEffect, useState } from "react";
import { useBookCall } from "../context/BookCallContext";
import { useReactiveColor } from "../context/ReactiveColorContext";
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

export default function BookCallModal() {
  const { isOpen, initialTopic, closeBookCall } = useBookCall();
  const { currentColor } = useReactiveColor();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [customTopic, setCustomTopic] = useState<string | null>(null);
  const [preferredSlot, setPreferredSlot] = useState("This week · Afternoon (EAT / UTC+3)");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DispatchResult | null>(null);
  const [copied, setCopied] = useState(false);

  const topic = customTopic ?? initialTopic;

  const resetAndClose = () => {
    setResult(null);
    setError(null);
    setCopied(false);
    setCustomTopic(null);
    closeBookCall();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setResult(null);
        setError(null);
        setCopied(false);
        setCustomTopic(null);
        closeBookCall();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeBookCall]);

  if (!isOpen) return null;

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
        setError(data.error || "Something went wrong.");
        setSubmitting(false);
        return;
      }

      setResult(data);
      setSubmitting(false);

      if (data.mode === "client-dispatch" && data.mailtoUrl) {
        window.location.href = data.mailtoUrl;
      }
    } catch {
      setError("Network error while preparing inquiry.");
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.fullText) return;
    try {
      await navigator.clipboard.writeText(result.fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-call-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-base/80 backdrop-blur-md"
        onClick={resetAndClose}
        aria-hidden="true"
      />

      {/* Modal Box */}
      <div className="relative z-10 w-full max-w-lg border border-line bg-surface p-6 shadow-2xl sm:p-8">
        {/* Top reactive hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px]"
          style={{
            background: `linear-gradient(to right, transparent, ${currentColor.hex}, transparent)`,
          }}
        />

        {/* Header */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted">
              <span
                className="inline-block h-3 w-[2px]"
                style={{ backgroundColor: currentColor.hex }}
                aria-hidden="true"
              />
              Direct Dispatch // {contact.email}
            </p>
            <h2
              id="book-call-title"
              className="font-display text-2xl font-bold tracking-tight text-text"
            >
              Book a Call &amp; Inquiry
            </h2>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-line bg-base text-muted transition-colors hover:border-amber hover:text-text"
            aria-label="Close popup"
          >
            ✕
          </button>
        </div>

        {result ? (
          <div className="space-y-5 border border-line bg-base/60 p-5">
            <div className="flex items-center gap-2.5 font-mono text-xs text-amber">
              <span className="inline-block h-4 w-[2px] bg-amber" />
              {result.mode === "server-sent"
                ? "INQUIRY DELIVERED DIRECTLY"
                : "EMAIL DISPATCH READY"}
            </div>
            <p className="text-sm leading-relaxed text-muted">
              {result.mode === "server-sent"
                ? `Your call request and brief were sent directly to ${result.to}. I will follow up shortly.`
                : `Your mail client was triggered with a pre-filled inquiry to ${result.to}. You can also launch Gmail directly or copy the brief below:`}
            </p>

            {result.mode === "client-dispatch" && (
              <div className="flex flex-wrap gap-3">
                {result.gmailUrl && (
                  <a
                    href={result.gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-amber bg-amber px-4 py-2 font-mono text-xs font-medium text-base transition-opacity hover:opacity-90"
                  >
                    Open in Gmail ↗
                  </a>
                )}
                {result.mailtoUrl && (
                  <a
                    href={result.mailtoUrl}
                    className="inline-flex items-center gap-2 border border-line bg-surface px-4 py-2 font-mono text-xs text-text transition-colors hover:border-amber"
                  >
                    Open Mail App
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-2 border border-line bg-surface px-4 py-2 font-mono text-xs text-muted transition-colors hover:border-amber hover:text-text"
                >
                  {copied ? "Copied ✓" : "Copy Brief"}
                </button>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setResult(null)}
                className="cursor-pointer font-mono text-xs text-muted hover:text-text"
              >
                ← Edit inquiry
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="cursor-pointer font-mono text-xs text-amber hover:underline"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex / Program Lead"
                  className="w-full border border-line bg-base px-3 py-2 text-sm text-text placeholder:text-muted/50 focus:border-amber focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted">
                  Your Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@org.com"
                  className="w-full border border-line bg-base px-3 py-2 text-sm text-text placeholder:text-muted/50 focus:border-amber focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted">
                Inquiry Scope
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setCustomTopic(t)}
                    className={`cursor-pointer border px-2.5 py-1 font-mono text-[10px] transition-colors ${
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
                Preferred Call Window
              </label>
              <input
                type="text"
                value={preferredSlot}
                onChange={(e) => setPreferredSlot(e.target.value)}
                className="w-full border border-line bg-base px-3 py-2 font-mono text-xs text-text focus:border-amber focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted">
                Project Brief / Inquiry *
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me what you're building, timeline, or goals..."
                className="w-full resize-none border border-line bg-base px-3 py-2 text-sm text-text placeholder:text-muted/50 focus:border-amber focus:outline-none"
              />
            </div>

            {error && (
              <p className="border border-red-500/40 bg-red-500/10 px-3 py-2 font-mono text-xs text-red-400">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="font-mono text-[10px] text-muted">
                Direct to {contact.email}
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="cursor-pointer border border-amber bg-amber px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-base transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {submitting ? "Preparing..." : "Fire Email Inquiry →"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
