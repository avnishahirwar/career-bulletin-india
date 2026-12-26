import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/latest-jobs</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/results</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/admit-cards</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/answer-keys</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/admissions</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/scholarships</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/syllabus</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/exam-calendar</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/official-websites</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/about</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/contact</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/privacy-policy</loc></url>
  <url><loc>https://career-bulletin-india.avnishahirwar.workers.dev/disclaimer</loc></url>
</urlset>`;

const ROBOTS_TXT = `User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: *
Allow: /

Sitemap: https://career-bulletin-india.avnishahirwar.workers.dev/sitemap.xml
`;

let serverEntry: ServerEntry | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (serverEntry) return serverEntry;
  const m = await import("@tanstack/react-start/server-entry");
  serverEntry = (m.default ?? m) as ServerEntry;
  return serverEntry;
}

async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const url = new URL(request.url);
    if (url.pathname === "/sitemap.xml") {
      return new Response(SITEMAP_XML, {
        status: 200,
        headers: {
          "content-type": "application/xml; charset=utf-8",
          "cache-control": "public, max-age=3600",
          "x-content-type-options": "nosniff",
        },
      });
    }
    if (url.pathname === "/robots.txt") {
      return new Response(ROBOTS_TXT, {
        status: 200,
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "public, max-age=3600",
          "x-content-type-options": "nosniff",
        },
      });
    }

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};