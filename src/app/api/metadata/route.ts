import { hostnameFromUrl } from "@/lib/generate";

function parseMeta(html: string, property: string): string | undefined {
  const escaped = property.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp(`<meta[^>]+property=["']${escaped}["'][^>]+content=["']([^"']+)`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${escaped}["']`, "i"),
    new RegExp(`<meta[^>]+name=["']${escaped}["'][^>]+content=["']([^"']+)`, "i"),
  ];
  for (const re of patterns) {
    const m = html.match(re);
    if (m?.[1]) return m[1].trim();
  }
  const title = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  return title?.[1]?.trim();
}

function isAllowedUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (!["http:", "https:"].includes(u.protocol)) return false;
    const host = u.hostname.toLowerCase();
    if (host === "localhost" || host.endsWith(".local")) return false;
    if (/^127\.|^10\.|^192\.168\.|^172\.(1[6-9]|2\d|3[01])\./.test(host)) return false;
    return true;
  } catch {
    return false;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url")?.trim();

  if (!url || !isAllowedUrl(url)) {
    return Response.json({ error: "Invalid or disallowed URL" }, { status: 400 });
  }

  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "CoreDump/1.0 (metadata preview)" },
      signal: AbortSignal.timeout(8000),
      redirect: "follow",
    });

    if (!res.ok) {
      return Response.json({
        title: hostnameFromUrl(url),
        source: hostnameFromUrl(url),
      });
    }

    const html = (await res.text()).slice(0, 120_000);
    const title =
      parseMeta(html, "og:title") ??
      parseMeta(html, "twitter:title") ??
      parseMeta(html, "title") ??
      hostnameFromUrl(url);
    const site =
      parseMeta(html, "og:site_name") ??
      parseMeta(html, "application-name") ??
      hostnameFromUrl(url);

    return Response.json({ title, source: site });
  } catch {
    return Response.json({
      title: hostnameFromUrl(url),
      source: hostnameFromUrl(url),
    });
  }
}
