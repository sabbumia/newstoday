/**
 * lib/newsapi.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Central service layer for all NewsAPI communication.
 *
 * Key-rotation strategy
 * ─────────────────────
 * All API keys are stored in NEWS_API_KEYS (comma-separated). On every
 * request the fetcher tries each key in order. A key is skipped and the next
 * one is tried whenever NewsAPI returns any of the following:
 *
 *   HTTP 401 – invalid / revoked key
 *   HTTP 429 – rate limit exceeded
 *   HTTP 426 – upgrade required (free-plan quota exhausted)
 *   body.code === "rateLimited"
 *   body.code === "apiKeyExhausted"
 *   body.code === "apiKeyInvalid"
 *   body.code === "apiKeyDisabled"
 *
 * If every key fails the function logs a warning and returns [].
 *
 * Rules:
 *  - This is the ONLY file that calls newsapi.org.
 *  - Keys are read exclusively from process.env.NEWS_API_KEYS (server-side).
 *  - All public exports return data already mapped to the existing PostSummary
 *    type so that UI components need zero changes.
 *  - On any unrecoverable error the functions return [] so pages never throw.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { PostSummary, PostTag } from "@/types/post";

// ─── Constants ────────────────────────────────────────────────────────────────

const BASE_URL = "https://newsapi.org/v2";

/** Shown whenever an article's urlToImage is null/undefined. */
export const FALLBACK_IMAGE = "/img/post/1.png";

/** Revalidation window in seconds (10 minutes). */
const REVALIDATE = 600;

/**
 * HTTP status codes and API error codes that mean "this key is exhausted /
 * invalid" — we should try the next key instead of giving up immediately.
 */
const ROTATION_HTTP_CODES  = new Set([401, 426, 429]);
const ROTATION_API_CODES   = new Set([
  "rateLimited",
  "apiKeyExhausted",
  "apiKeyInvalid",
  "apiKeyDisabled",
]);

// ─── NewsAPI response types ───────────────────────────────────────────────────

export interface NewsApiSource {
  id: string | null;
  name: string;
}

export interface NewsApiArticle {
  source:      NewsApiSource;
  author:      string | null;
  title:       string;
  description: string | null;
  url:         string;
  urlToImage:  string | null;
  publishedAt: string;
  content:     string | null;
}

interface NewsApiResponse {
  status:        string;
  totalResults?: number;
  articles?:     NewsApiArticle[];
  message?:      string;
  code?:         string;
}

// ─── Supported NewsAPI categories ────────────────────────────────────────────

export type NewsApiCategory =
  | "business"
  | "entertainment"
  | "general"
  | "health"
  | "science"
  | "sports"
  | "technology";

// ─── Key pool ─────────────────────────────────────────────────────────────────

/**
 * Parses NEWS_API_KEYS (comma-separated) into an ordered array.
 * Falls back to the legacy NEWS_API_KEY single-key variable for backwards
 * compatibility.
 *
 * The array is computed once at module load time — no repeated env reads.
 */
function loadApiKeys(): string[] {
  const multi  = process.env.NEWS_API_KEYS ?? "";
  const single = process.env.NEWS_API_KEY  ?? "";

  // Parse the comma-separated list, drop blank entries
  const keys = multi
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);

  // If NEWS_API_KEYS is empty, fall back to the single-key variable
  if (keys.length === 0 && single) keys.push(single);

  if (keys.length === 0) {
    console.error(
      "[newsapi] No API keys found. " +
      "Set NEWS_API_KEYS (comma-separated) in your .env.local file."
    );
  }

  return keys;
}

/** Immutable ordered key pool — computed once at cold-start. */
const API_KEYS: readonly string[] = loadApiKeys();

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Formats a publishedAt ISO string into a readable date like "Jun 22, 2026".
 * Falls back to the raw string on parse error.
 */
function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day:   "numeric",
      year:  "numeric",
    });
  } catch {
    return iso;
  }
}

/**
 * Strips the "[+N chars]" suffix that NewsAPI appends to content/description.
 */
function cleanText(text: string | null | undefined): string {
  if (!text) return "";
  return text.replace(/\s*\[\+\d+ chars\]\s*$/, "").trim();
}

// ─── Core fetcher with key rotation ──────────────────────────────────────────

/**
 * Fetches a NewsAPI URL by trying each key in order.
 *
 * The `buildUrl` callback receives one key at a time and returns the full URL
 * with that key embedded. This keeps the rotation logic centralised and the
 * individual fetchers clean.
 *
 * Returns the parsed articles array, or [] if every key fails.
 */
async function fetchWithKeyRotation(
  buildUrl: (apiKey: string) => string,
  label:    string
): Promise<NewsApiArticle[]> {
  if (API_KEYS.length === 0) return [];

  for (let i = 0; i < API_KEYS.length; i++) {
    const key = API_KEYS[i]!; // i < API_KEYS.length is guaranteed by the loop
    const url = buildUrl(key);
    const keyLabel = `key[${i + 1}/${API_KEYS.length}] …${key.slice(-6)}`;

    try {
      const res = await fetch(url, { next: { revalidate: REVALIDATE } });

      // ── HTTP-level rotation triggers ──────────────────────────────────────
      if (ROTATION_HTTP_CODES.has(res.status)) {
        console.warn(
          `[newsapi] ${label}: ${keyLabel} returned HTTP ${res.status} — rotating to next key.`
        );
        continue; // try next key
      }

      // ── Other non-OK HTTP errors (e.g. 500) ──────────────────────────────
      if (!res.ok) {
        console.error(
          `[newsapi] ${label}: ${keyLabel} returned HTTP ${res.status} ${res.statusText}.`
        );
        // A server-side error is not a key problem — stop rotating and return []
        return [];
      }

      const data: NewsApiResponse = await res.json();

      // ── API-level rotation triggers ───────────────────────────────────────
      if (data.status !== "ok") {
        if (data.code && ROTATION_API_CODES.has(data.code)) {
          console.warn(
            `[newsapi] ${label}: ${keyLabel} returned code "${data.code}" — rotating to next key.`
          );
          continue; // try next key
        }
        // Other API errors (e.g. bad query) — not a key problem
        console.error(
          `[newsapi] ${label}: API error (${data.code ?? "unknown"}): ${data.message}`
        );
        return [];
      }

      // ── Success ───────────────────────────────────────────────────────────
      if (i > 0) {
        // Log whenever we had to rotate so you can see which keys are exhausted
        console.info(
          `[newsapi] ${label}: succeeded with ${keyLabel} after ${i} rotation(s).`
        );
      }
      return data.articles ?? [];

    } catch (err) {
      // Network-level error (DNS, timeout) — not a key problem, stop immediately
      console.error(`[newsapi] ${label}: network error with ${keyLabel}:`, err);
      return [];
    }
  }

  // All keys exhausted
  console.error(
    `[newsapi] ${label}: all ${API_KEYS.length} API key(s) failed. ` +
    "Consider adding more keys or waiting for the daily quota to reset."
  );
  return [];
}

// ─── Mapper ──────────────────────────────────────────────────────────────────

/**
 * Converts a raw NewsApiArticle into a PostSummary that all existing UI
 * components already accept.
 */
export function mapArticleToPostSummary(
  article: NewsApiArticle,
  index:   number,
  tag?:    PostTag
): PostSummary {
  return {
    id:     `news-${index}-${encodeURIComponent(article.url).slice(-20)}`,
    title:  article.title || "Untitled",
    href:   article.url,
    image:  article.urlToImage ?? FALLBACK_IMAGE,
    date:   formatDate(article.publishedAt),
    author: article.author ?? article.source.name ?? "Unknown",
    excerpt: cleanText(article.description),
    tag,
  };
}

// ─── Fetchers ─────────────────────────────────────────────────────────────────

/**
 * Fetches top-headlines for a given NewsAPI category.
 * Automatically rotates through all available API keys on quota/auth errors.
 *
 * @param category  - One of the 7 NewsAPI-supported categories.
 * @param pageSize  - Number of articles to return (max 100).
 */
export async function fetchTopHeadlines(
  category: NewsApiCategory,
  pageSize = 5
): Promise<NewsApiArticle[]> {
  return fetchWithKeyRotation(
    (key) =>
      `${BASE_URL}/top-headlines?category=${category}&pageSize=${pageSize}&language=en&apiKey=${key}`,
    `top-headlines[${category}]`
  );
}

/**
 * Fetches articles from /everything using a keyword query.
 * Used for categories not mapped to a top-headlines category (e.g. fashion, food).
 * Automatically rotates through all available API keys on quota/auth errors.
 *
 * @param query     - Search keyword(s).
 * @param pageSize  - Number of articles to return (max 100).
 */
export async function fetchEverything(
  query:    string,
  pageSize = 5
): Promise<NewsApiArticle[]> {
  const encodedQuery = encodeURIComponent(query);
  return fetchWithKeyRotation(
    (key) =>
      `${BASE_URL}/everything?q=${encodedQuery}&pageSize=${pageSize}&language=en&sortBy=publishedAt&apiKey=${key}`,
    `everything[${query}]`
  );
}

// ─── Convenience mapped fetchers ──────────────────────────────────────────────

/**
 * Fetches top-headlines and returns them pre-mapped to PostSummary[].
 */
export async function fetchHeadlinesAsPosts(
  category: NewsApiCategory,
  pageSize: number,
  tag?:     PostTag
): Promise<PostSummary[]> {
  const articles = await fetchTopHeadlines(category, pageSize);
  return articles.map((a, i) => mapArticleToPostSummary(a, i, tag));
}

/**
 * Fetches /everything results and returns them pre-mapped to PostSummary[].
 */
export async function fetchEverythingAsPosts(
  query:    string,
  pageSize: number,
  tag?:     PostTag
): Promise<PostSummary[]> {
  const articles = await fetchEverything(query, pageSize);
  return articles.map((a, i) => mapArticleToPostSummary(a, i, tag));
}
