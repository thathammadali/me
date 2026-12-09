"use client";
import { useState } from "react";

export default function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`text-sm text-graphite underline-offset-4 hover:text-ink hover:underline ${className}`}
      aria-live="polite"
    >
      {copied ? "Email copied" : email}
    </button>
  );
}
