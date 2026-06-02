"use client";

import { useState } from "react";
import { CATEGORIES, type AddCanvasPayload, type Category } from "@/types/canvas";

type Tab = "link" | "audio" | "snippet" | "note";

const TAG_OPTIONS: Category[] = ["AI", "SECURITY", "SOCIETY", "CYBER"];

export function AddToCanvas({ onAdd }: { onAdd: (payload: AddCanvasPayload) => void }) {
  const [tab, setTab] = useState<Tab>("link");
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [take, setTake] = useState("");
  const [source, setSource] = useState("");
  const [quote, setQuote] = useState("");
  const [attribution, setAttribution] = useState("");
  const [audioSrc, setAudioSrc] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [tags, setTags] = useState<Category[]>(["AI"]);

  const toggleTag = (tag: Category) => {
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const reset = () => {
    setUrl("");
    setTitle("");
    setTake("");
    setSource("");
    setQuote("");
    setAttribution("");
    setAudioSrc("");
    setNoteBody("");
  };

  const submit = () => {
    const baseTags = tags.length ? tags : (["OPINION"] as Category[]);

    if (tab === "link" && url.trim() && title.trim()) {
      onAdd({
        type: "link",
        title: title.trim(),
        url: url.trim(),
        source: source.trim() || undefined,
        take: take.trim() || undefined,
        tags: baseTags,
      });
      reset();
      return;
    }

    if (tab === "audio" && audioSrc.trim() && title.trim()) {
      onAdd({
        type: "audio",
        title: title.trim(),
        src: audioSrc.trim(),
        take: take.trim() || undefined,
        tags: [...baseTags, "AUDIO"].filter((t, i, a) => a.indexOf(t) === i) as Category[],
      });
      reset();
      return;
    }

    if (tab === "snippet" && quote.trim() && attribution.trim()) {
      onAdd({
        type: "snippet",
        quote: quote.trim(),
        attribution: attribution.trim(),
        url: url.trim() || undefined,
        take: take.trim() || undefined,
        tags: baseTags,
      });
      reset();
      return;
    }

    if (tab === "note" && noteBody.trim()) {
      onAdd({
        type: "note",
        body: noteBody.trim(),
        tags: baseTags,
      });
      reset();
    }
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "link", label: "link" },
    { id: "audio", label: "audio" },
    { id: "snippet", label: "snippet" },
    { id: "note", label: "note" },
  ];

  return (
    <section className="border border-[var(--border)] bg-[var(--surface)] p-3">
      <div className="flex border border-[var(--border)]">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex-1 border-r border-[var(--border)] px-2 py-1.5 font-mono text-[10px] uppercase last:border-r-0 ${
              tab === t.id ? "bg-[var(--foreground)] text-[var(--background)]" : "hover:bg-[var(--hover)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        {(tab === "link" || tab === "snippet") && (
          <input
            type="url"
            placeholder={tab === "snippet" ? "source URL (optional)..." : "paste URL — Substack, news, etc..."}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="field"
          />
        )}
        {tab === "audio" && (
          <input
            type="url"
            placeholder="audio file URL (.mp3, .m4a)..."
            value={audioSrc}
            onChange={(e) => setAudioSrc(e.target.value)}
            className="field"
          />
        )}
        {(tab === "link" || tab === "audio") && (
          <input
            type="text"
            placeholder="title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="field"
          />
        )}
        {tab === "link" && (
          <input
            type="text"
            placeholder="source — e.g. Prof. Name · Substack"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="field"
          />
        )}
        {tab === "snippet" && (
          <>
            <textarea
              placeholder="paste quote from article..."
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              rows={3}
              className="field resize-y"
            />
            <input
              type="text"
              placeholder="attribution — author, piece title"
              value={attribution}
              onChange={(e) => setAttribution(e.target.value)}
              className="field"
            />
          </>
        )}
        {tab === "note" && (
          <textarea
            placeholder="your note..."
            value={noteBody}
            onChange={(e) => setNoteBody(e.target.value)}
            rows={4}
            className="field resize-y"
          />
        )}
        {tab !== "note" && (
          <textarea
            placeholder="your take..."
            value={take}
            onChange={(e) => setTake(e.target.value)}
            rows={2}
            className="field resize-y"
          />
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1">
        {TAG_OPTIONS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => toggleTag(tag)}
            className={`border px-2 py-0.5 font-mono text-[10px] uppercase ${
              tags.includes(tag)
                ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                : "border-[var(--border)] hover:bg-[var(--hover)]"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <button type="button" onClick={submit} className="btn-primary mt-3 w-full">
        + add to canvas
      </button>

      <p className="mt-2 font-mono text-[9px] text-[var(--muted)]">
        Saved in this browser. Edit {`src/data/canvas.json`} for permanent seed content.
      </p>
    </section>
  );
}
