"use client";

import { useState } from "react";

export default function CopyCommandBox({ command }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-6 flex flex-col gap-3 border border-[#1f2e25] bg-[#070908] p-4 sm:flex-row sm:items-center sm:justify-between">
      <code className="overflow-x-auto text-xs text-[#39ff88] sm:text-sm">$ {command}</code>
      <button
        type="button"
        onClick={handleCopy}
        className="shrink-0 border border-[#39ff88]/50 px-3 py-1.5 text-xs uppercase tracking-wider text-[#39ff88] transition hover:bg-[#39ff88] hover:text-[#070908]"
      >
        {copied ? "COPIADO" : "COPIAR CMD"}
      </button>
    </div>
  );
}