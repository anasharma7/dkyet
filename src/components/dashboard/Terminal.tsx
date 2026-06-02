"use client";

import { useState } from "react";

const HELP = `commands:
  help     — this message
  clear    — clear terminal
  stats    — show canvas stats hint
  reset    — restore seed data (browser)`;

export function Terminal({ onReset }: { onReset: () => void }) {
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
    } else if (c === "stats") {
      setLines((l) => [...l, `> ${cmd}`, "see footer metrics; items persist in localStorage."]);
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
        />
      </form>
    </section>
  );
}
