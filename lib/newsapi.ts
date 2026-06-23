/**
 * lib/newsapi.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Central service layer for all NewsAPI communication.
 *
 * Rules:
 *  - This is the ONLY file that calls newsapi.org.
 *  - The API key is read exclusively from process.env.NEWS_API_KEY (server-side).
 *  - All public exports return data already mapped to the existing PostSummary
 *    type so that UI components need zero changes.
 *  - On any network or API error the functions return [] (empty array) so pages
 *    never throw — they simply render nothing for that section.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { PostSummary, PostTag } from "@/types/post";

// ─── Constants ────────────────────────────────────────────────────────────────

const BASE_URL = "https://newsapi.org/v2";

/** Shown whenever an article's urlToImage is null/undefined. */
export const FALLBACK_IMAGE = "/img/post/1.png";

/** Revalidation window in seconds (10 minutes). */
const REVALIDATE = 600;

// ─── NewsAPI response types ───────────────────────────────────────────────────

export interface NewsApiSource {
  id: string | null;
  name: string;
}

export interface NewsApiArticle {
  source: NewsApiSource;
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

interface NewsApiResponse {
  status: string;
  totalResults?: number;
  articles?: NewsApiArticle[];
  message?: string;
  code?: string;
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

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getApiKey(): string {
  const key = process.env.NEWS_API_KEY;
  if (!key) {
    console.error("[newsapi] NEWS_API_KEY is not set in environment variables.");
    return "";
  }
  return key;
}

/**
 * Formats a publishedAt ISO string into a readable date like "Jun 22, 2026".
 * Falls back to the raw string on parse error.
 */
function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

/**
 * Strips "[+N chars]" suffix that NewsAPI appends to content/description.
 */
function cleanText(text: string | null | undefined): string {
  if (!text) return "";
  return text.replace(/\s*\[\+\d+ chars\]\s*$/, "").trim();
}

// ─── Mapper ──────────────────────────────────────────────────────────────────

/**
 * Converts a raw NewsApiArticle into a PostSummary that all existing UI
 * components already accept.
 *
 * @param article  - The raw NewsAPI article object.
 * @param index    - Position in the array; used to generate a stable id.
 * @param tag      - The PostTag to attach (category label, color, href).
 */
export function mapArticleToPostSummary(
  article: NewsApiArticle,
  index: number,
  tag?: PostTag
): PostSummary {
  return {
    id: `news-${index}-${encodeURIComponent(article.url).slice(-20)}`,
    title: article.title || "Untitled",
    href: article.url,
    image: article.urlToImage ?? FALLBACK_IMAGE,
    date: formatDate(article.publishedAt),
    author: article.author ?? article.source.name ?? "Unknown",
    excerpt: cleanText(article.description),
    tag,
  };
}

// ─── Fetchers ─────────────────────────────────────────────────────────────────

/**
 * Fetches top-headlines for a given NewsAPI category.
 *
 * @param category  - One of the 7 NewsAPI-supported categories.
 * @param pageSize  - Number of articles to return (max 100).
 */
export async function fetchTopHeadlines(
  category: NewsApiCategory,
  pageSize = 5
): Promise<NewsApiArticle[]> {
  const key = getApiKey();
  if (!key) return [];

  const url = `${BASE_URL}/top-headlines?category=${category}&pageSize=${pageSize}&language=en&apiKey=${key}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE },
    });

    if (!res.ok) {
      console.error(`[newsapi] top-headlines fetch failed: ${res.status} ${res.statusText}`);
      return [];
    }

    const data: NewsApiResponse = await res.json();

    if (data.status !== "ok") {
      console.error(`[newsapi] API error (${data.code}): ${data.message}`);
      return [];
    }

    return data.articles ?? [];
  } catch (err) {
    console.error("[newsapi] Network error fetching top-headlines:", err);
    return [];
  }
}

/**
 * Fetches articles from the /everything endpoint using a keyword query.
 * Used for categories that don't map to a NewsAPI top-headlines category
 * (e.g., "fashion", "food").
 *
 * @param query     - Search keyword(s).
 * @param pageSize  - Number of articles to return (max 100).
 */
export async function fetchEverything(
  query: string,
  pageSize = 5
): Promise<NewsApiArticle[]> {
  const key = getApiKey();
  if (!key) return [];

  const encodedQuery = encodeURIComponent(query);
  const url = `${BASE_URL}/everything?q=${encodedQuery}&pageSize=${pageSize}&language=en&sortBy=publishedAt&apiKey=${key}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE },
    });

    if (!res.ok) {
      console.error(`[newsapi] everything fetch failed: ${res.status} ${res.statusText}`);
      return [];
    }

    const data: NewsApiResponse = await res.json();

    if (data.status !== "ok") {
      console.error(`[newsapi] API error (${data.code}): ${data.message}`);
      return [];
    }

    return data.articles ?? [];
  } catch (err) {
    console.error("[newsapi] Network error fetching everything:", err);
    return [];
  }
}

// ─── Convenience mapped fetchers ──────────────────────────────────────────────

/**
 * Fetches top-headlines and returns them pre-mapped to PostSummary[].
 */
export async function fetchHeadlinesAsPosts(
  category: NewsApiCategory,
  pageSize: number,
  tag?: PostTag
): Promise<PostSummary[]> {
  const articles = await fetchTopHeadlines(category, pageSize);
  return articles.map((a, i) => mapArticleToPostSummary(a, i, tag));
}

/**
 * Fetches /everything results and returns them pre-mapped to PostSummary[].
 */
export async function fetchEverythingAsPosts(
  query: string,
  pageSize: number,
  tag?: PostTag
): Promise<PostSummary[]> {
  const articles = await fetchEverything(query, pageSize);
  return articles.map((a, i) => mapArticleToPostSummary(a, i, tag));
}
