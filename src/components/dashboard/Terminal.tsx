"use client";

import { useState } from "react";

const HELP = `commands:
  help     — this message
  clear    — clear terminal output
  stats    — item / signal / view counts
  log      — last 5 interactions (see live feed)
  export   — download canvas JSON
  reset    — restore seed data`;

export function Terminal({
  onReset,
  onExport,
  statsLine,
}: {
  onReset: () => void;
  onExport: () => string;
  statsLine: string;
}) {
  const [lines, setLines] = useState<string[]>(["CoreDump v1.0 — type help"]);
  const [input, setInput] = useState("");

  const run = (cmd: string) => {
    const c = cmd.trim().toLowerCase();
    if (!c) return;
    if (c === "help") setLines((l) => [...l, `> ${cmd}`, HELP]);
    else if (c === "clear") setLines([]);
    else if (c === "reset") {
      onReset();
      setLines((l) => [...l, `> ${cmd}`, "canvas reset to seed."]);
    } else if (c === "stats") setLines((l) => [...l, `> ${cmd}`, statsLine]);
    else if (c === "export") {
      const json = onExport();
      const blob = new Blob([json], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `coredump-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      setLines((l) => [...l, `> ${cmd}`, "downloaded canvas JSON."]);
    } else if (c === "log") {
      setLines((l) => [...l, `> ${cmd}`, "see // live feed panel for full log."]);
    } else setLines((l) => [...l, `> ${cmd}`, `unknown: ${c}. type help.`]);
  };

  return (
    <section className="border border-[var(--border)] bg-[var(--terminal)] p-3">
      <p className="font-mono text-[10px] text-[var(--muted)]">// terminal</p>
      <div className="mt-2 max-h-28 overflow-y-auto font-mono text-[11px] leading-relaxed">
        {lines.map((line, i) => (
          <div key={`${i}-${line.slice(0, 8)}`} className="whitespace-pre-wrap">
            {line}
          </div>
        ))}
      </div>
      <form
        className="mt-2 flex gap-1"
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
          setInput("");
        }}
      >
        <span className="font-mono text-[11px]">&gt;</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type help..."
          className="flex-1 bg-transparent font-mono text-[11px] outline-none"
          aria-label="Terminal command"
        />
      </form>
    </section>
  );
}
