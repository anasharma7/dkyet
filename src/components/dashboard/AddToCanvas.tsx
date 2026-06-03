"use client";

import { useCallback, useEffect, useState } from "react";
import { buildAddPayload, validateAddPayload } from "@/lib/generate";
import type { AddCanvasPayload, AddItemOptions, Category } from "@/types/canvas";

type Tab = "link" | "headline" | "audio" | "snippet" | "note";

const TAG_OPTIONS: Category[] = ["AI", "SECURITY", "SOCIETY", "CYBER"];

export function AddToCanvas({
  onAdd,
}: {
  onAdd: (payload: AddCanvasPayload, options?: AddItemOptions) => void;
}) {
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
  const [alsoHeadline, setAlsoHeadline] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [fetching, setFetching] = useState(false);

  const fields = {
    url,
    title,
    take,
    source,
    quote,
    attribution,
    audioSrc,
    noteBody,
  };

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
    setError(null);
  };

  const fetchMetadata = useCallback(async (rawUrl: string) => {
    if (!rawUrl.trim()) return;
    try {
      new URL(rawUrl.trim());
    } catch {
      return;
    }
    setFetching(true);
    setError(null);
    try {
      const res = await fetch(`/api/metadata?url=${encodeURIComponent(rawUrl.trim())}`);
      const json = (await res.json()) as { title?: string; source?: string; error?: string };
      if (json.title && !title.trim()) setTitle(json.title);
      if (json.source && !source.trim()) {
        const src =
          tab === "link" && rawUrl.includes("substack.com")
            ? `${json.source} · Substack`
            : json.source;
        setSource(src);
      }
    } catch {
      setError("Could not fetch page preview — fill title manually.");
    } finally {
      setFetching(false);
    }
  }, [title, source, tab]);

  useEffect(() => {
    if (tab !== "link" && tab !== "headline") return;
    if (!url.trim()) return;
    const t = setTimeout(() => fetchMetadata(url), 600);
    return () => clearTimeout(t);
  }, [url, tab, fetchMetadata]);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    setError(null);
    setSuccess(null);

    const validationError = validateAddPayload(tab, fields);
    if (validationError) {
      setError(validationError);
      return;
    }

    const payload = buildAddPayload(tab, fields, tags);
    if (!payload) {
      setError("Could not build item.");
      return;
    }

    onAdd(payload, tab === "link" ? { alsoHeadline } : undefined);
    setSuccess(
      tab === "link" && alsoHeadline
        ? `Added link + headline to wire.`
        : `Added ${tab} to canvas.`,
    );
    reset();
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "link", label: "link" },
    { id: "headline", label: "wire" },
    { id: "audio", label: "audio" },
    { id: "snippet", label: "snippet" },
    { id: "note", label: "note" },
  ];

  return (
    <section className="border border-[var(--border)] bg-[var(--surface)] p-3">
      <form onSubmit={submit}>
        <div className="flex border border-[var(--border)] overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setError(null);
                setSuccess(null);
              }}
              className={`shrink-0 flex-1 border-r border-[var(--border)] px-2 py-1.5 font-mono text-[10px] uppercase last:border-r-0 ${
                tab === t.id
                  ? "bg-[var(--foreground)] text-[var(--background)]"
                  : "hover:bg-[var(--hover)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          {(tab === "link" || tab === "headline" || tab === "snippet") && (
            <input
              type="url"
              placeholder={
                tab === "snippet"
                  ? "source URL (optional)..."
                  : "paste URL — Substack, news, etc..."
              }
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
          {(tab === "link" || tab === "headline" || tab === "audio") && (
            <input
              type="text"
              placeholder={fetching ? "fetching title…" : "title..."}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="field"
            />
          )}
          {(tab === "link" || tab === "headline") && (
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
          {tab !== "note" && tab !== "headline" && (
            <textarea
              placeholder="your take..."
              value={take}
              onChange={(e) => setTake(e.target.value)}
              rows={2}
              className="field resize-y"
            />
          )}
        </div>

        {tab === "link" && (
          <label className="mt-2 flex cursor-pointer items-center gap-2 font-mono text-[10px]">
            <input
              type="checkbox"
              checked={alsoHeadline}
              onChange={(e) => setAlsoHeadline(e.target.checked)}
              className="accent-[var(--foreground)]"
            />
            also add to headline wire
          </label>
        )}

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

        {error && (
          <p className="mt-2 font-mono text-[10px] text-red-700" role="alert">
            {error}
          </p>
        )}
        {success && (
          <p className="mt-2 font-mono text-[10px] text-emerald-800" role="status">
            {success}
          </p>
        )}

        <button type="submit" className="btn-primary mt-3 w-full">
          + add to canvas
        </button>
      </form>

      <p className="mt-2 font-mono text-[9px] text-[var(--muted)]">
        Paste a URL to auto-generate title &amp; source. All input saved in this browser.
      </p>
    </section>
  );
}
