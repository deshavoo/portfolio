"use client";

import { useState } from "react";

export default function CopyButton({ value, t }: { value: string; t: { copy: string; copied: string } }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still there to select.
    }
  };
  return (
    <button type="button" onClick={copy} className="chip text-base" aria-live="polite">
      {copied ? t.copied : t.copy}
    </button>
  );
}
