"use client";

import { useEffect, useRef, useState } from "react";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState(label);

  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied ✓");
    } catch {
      setStatus("Could not copy");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(label), 2000);
  };

  return (
    <button type="button" onClick={copy} className="rounded-full border border-border px-6 py-3 font-medium hover:border-accent">
      <span aria-live="polite">{status}</span>
    </button>
  );
}
