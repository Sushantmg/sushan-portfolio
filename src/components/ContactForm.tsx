"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/data";

const MAX = 600;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const TOPICS = [
  {
    label: "internship",
    starter: "Hi Sushan — I'm reaching out about an internship opportunity. ",
  },
  {
    label: "freelance project",
    starter: "Hi Sushan — I have a project in mind: ",
  },
  {
    label: "collaboration",
    starter: "Hi Sushan — I'd love to collaborate on ",
  },
  {
    label: "just saying hi",
    starter: "Hi Sushan — just wanted to say ",
  },
];

type ErrorField = "email" | "message" | null;

function errorMessageForCode(code?: string) {
  switch (code) {
    case "too_many":
      return "too many messages from this device — email me directly";
    case "too_long":
      return "that message is too long — shorten it and send again";
    case "bad_email":
      return "that email doesn't look right — check it or leave it blank";
    case "too_short":
      return "give it a few more words, then send again";
    default:
      return "give it a few more words, then send again";
  }
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error" | "mailto"
  >("idle");
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState<ErrorField>(null);

  const reset = () => {
    setStatus("idle");
    setError("");
    setErrorField(null);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!message.trim() || status === "sending") return;

    const trimmedEmail = email.trim();
    if (trimmedEmail && !EMAIL_RE.test(trimmedEmail)) {
      setStatus("error");
      setErrorField("email");
      setError("that email doesn't look right — check it or leave it blank");
      return;
    }

    setStatus("sending");
    setError("");
    setErrorField(null);
    try {
      const form = e.currentTarget;
      const honeypot = new FormData(form).get("company")?.toString() ?? "";
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: trimmedEmail,
          message,
          company: honeypot,
        }),
      });
      const data = (await res.json().catch(() => ({ ok: false }))) as {
        ok: boolean;
        error?: string;
      };

      if (data.ok) {
        setStatus("sent");
        setMessage("");
        return;
      }

      if (data.error === "mail_not_configured" || data.error === "send_failed") {
        fallbackMailto();
        return;
      }

      setErrorField(
        data.error === "too_long" || data.error === "too_short"
          ? "message"
          : data.error === "bad_email"
            ? "email"
            : null,
      );
      setError(errorMessageForCode(data.error));
      setStatus("error");
    } catch {
      fallbackMailto();
    }
  };

  const fallbackMailto = () => {
    const subject = encodeURIComponent(`Hello from ${name || "your site"}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name || "anonymous"}${email.trim() ? `\nreply to: ${email.trim()}` : ""}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    // Tell the user what actually happened — otherwise the form just resets
    // and it looks like the message vanished.
    setStatus("mailto");
    setError("");
    setErrorField(null);
  };

  return (
    // noValidate: the browser's native constraint validation would block
    // submission and show a raw tooltip instead of the form's own message
    // (and would stop the custom validation from ever running).
    <form onSubmit={submit} noValidate className="border-b border-line p-5">
      <div className="border-l-2 border-transparent pl-3 transition-colors duration-200 focus-within:border-acid">
        <label htmlFor="cn-name" className="label text-muted">
          / from
        </label>
        <input
          id="cn-name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="your name"
          maxLength={80}
          autoComplete="name"
          className="mt-2 w-full border-b border-line bg-transparent pb-2 font-mono text-sm text-ink caret-acid placeholder:text-muted transition-colors duration-200 focus:border-acid focus:bg-acid/[0.03] focus:outline-none"
        />
      </div>
      <span className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
        <label htmlFor="cn-company">Company (leave blank)</label>
        <input
          id="cn-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </span>
      <div
        className={`mt-5 border-l-2 pl-3 transition-colors duration-200 focus-within:border-acid ${
          errorField === "email" ? "border-vermilion" : "border-transparent"
        }`}
      >
        <label htmlFor="cn-email" className="label block text-muted">
          / reply-to <span className="text-muted">(optional)</span>
        </label>
      <input
        id="cn-email"
        name="email"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (status === "error" || status === "mailto") reset();
        }}
        placeholder="you@company.com"
        maxLength={120}
        autoComplete="email"
        spellCheck={false}
        inputMode="email"
        aria-describedby={errorField === "email" ? "cn-status" : undefined}
        aria-invalid={errorField === "email"}
        className={`mt-2 w-full border-b bg-transparent pb-2 font-mono text-sm text-ink caret-acid placeholder:text-muted transition-colors duration-200 focus:border-acid focus:bg-acid/[0.03] focus:outline-none ${
          errorField === "email" ? "border-vermilion" : "border-line"
        }`}
        />
      </div>
      <div className="mt-5 border-l-2 border-transparent pl-3">
        <p className="label text-muted">
          / quick start <span className="text-muted">(optional)</span>
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {TOPICS.map((topic) => (
            <button
              key={topic.label}
              type="button"
              onClick={() => {
                if (status !== "idle" && status !== "sending") reset();
                setMessage((prev) =>
                  prev.trim()
                    ? `${prev.replace(/\s+$/, "")} ${topic.starter}`
                    : topic.starter,
                );
                document.getElementById("cn-message")?.focus();
              }}
              aria-label={`Start message about ${topic.label}`}
              className="border border-line bg-carbon px-2.5 py-1 font-mono text-[0.65rem] text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[2px_2px_0_0_#c7f542]"
            >
              {topic.label}
            </button>
          ))}
        </div>
      </div>
      <div
        className={`mt-5 border-l-2 pl-3 transition-colors duration-200 focus-within:border-acid ${
          errorField === "message" ? "border-vermilion" : "border-transparent"
        }`}
      >
        <label htmlFor="cn-message" className="label block text-muted">
          / message
        </label>
      <textarea
        id="cn-message"
        name="message"
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          if (status === "sent" || status === "error" || status === "mailto") {
            reset();
          }
        }}
        placeholder="what are we building? — timelines, goals, links welcome"
        rows={3}
        maxLength={MAX}
        required
        aria-describedby="cn-status"
        aria-invalid={errorField === "message"}
        className={`mt-2 w-full resize-none border-b bg-transparent pb-2 font-mono text-sm text-ink caret-acid placeholder:text-muted transition-colors duration-200 focus:border-acid focus:bg-acid/[0.03] focus:outline-none ${
          errorField === "message" ? "border-vermilion" : "border-line"
        }`}
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span
          id="cn-status"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className={`font-mono text-[0.65rem] transition-colors duration-200 ${
            status === "error"
              ? "text-vermilion"
              : status === "sent"
                ? "text-acid"
                : status === "idle" && message.length > MAX * 0.9
                  ? "text-vermilion"
                  : "text-muted"
          }`}
        >
          {status === "sending"
            ? "sending…"
            : status === "sent"
              ? "✓ sent — replies within a day"
              : status === "mailto"
                ? "opening your mail app — hit send there"
                : status === "error"
                  ? error
                  : `${message.length}/${MAX}`}
        </span>
        <button
          type="submit"
          disabled={!message.trim() || status === "sending"}
          className="group inline-flex items-center gap-2 bg-acid px-4 py-2 text-xs font-bold text-carbon shadow-[3px_3px_0_0_#ece9de] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#ece9de] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0_0_#ece9de] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          send{" "}
          <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
      {status === "sent" && (
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setMessage("");
            reset();
          }}
          className="mt-3 inline-flex items-center gap-2 border border-line px-3 py-1.5 font-mono text-[0.65rem] text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-acid hover:text-acid hover:shadow-[3px_3px_0_0_#c7f542]"
        >
          <span aria-hidden>↺</span> write another message
        </button>
      )}
    </form>
  );
}