"use client";

import { useState, useMemo } from "react";
import { newsArticles, NewsArticle, NewsStatus } from "@/lib/admin/data";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const STATUS_TABS: { label: string; value: NewsStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Published", value: "published" },
  { label: "Draft", value: "draft" },
  { label: "Scheduled", value: "scheduled" },
  { label: "Archived", value: "archived" },
];

const CATEGORIES = [
  "All",
  "Technology",
  "Business",
  "Sports",
  "Health",
  "Fashion",
  "Food",
  "Lifestyle",
  "General",
];

const STATUS_BADGE: Record<NewsStatus, string> = {
  published: "bg-emerald-100 text-emerald-700",
  draft:     "bg-amber-100 text-amber-700",
  scheduled: "bg-blue-100 text-blue-700",
  archived:  "bg-slate-100 text-slate-600",
};

function formatViews(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n === 0 ? "—" : String(n);
}

function formatDate(d: string): string {
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// ─── Icons ────────────────────────────────────────────────────────────────────

function PencilIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 012.828 2.828L11.828 15.828a2 2 0 01-1.414.586H9v-2a2 2 0 01.586-1.414z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-.274.857-.68 1.655-1.19 2.367" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l18 18" />
    </svg>
  );
}

// ─── Stat Pill ────────────────────────────────────────────────────────────────

function StatPill({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium ${color}`}>
      <span className="text-xs opacity-70">{label}</span>
      <span className="font-bold">{value}</span>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const PAGE_SIZE = 10;

export default function NewsManagementPage() {
  const [articles, setArticles] = useState<NewsArticle[]>(newsArticles);
  const [activeTab, setActiveTab] = useState<NewsStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // ── Filtered data ──────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchTab = activeTab === "all" || a.status === activeTab;
      const matchSearch =
        search === "" ||
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.author.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === "All" || a.category === categoryFilter;
      return matchTab && matchSearch && matchCat;
    });
  }, [articles, activeTab, search, categoryFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // ── Actions ────────────────────────────────────────────────────────────────
  const toggleFeatured = (id: number) => {
    setArticles((prev) =>
      prev.map((a) => (a.id === id ? { ...a, featured: !a.featured } : a))
    );
  };

  const togglePublish = (id: number) => {
    setArticles((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        return {
          ...a,
          status: a.status === "published" ? "draft" : "published",
        };
      })
    );
  };

  const confirmDelete = (id: number) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
    setDeletingId(null);
  };

  const handleTabChange = (tab: NewsStatus | "all") => {
    setActiveTab(tab);
    setPage(1);
  };

  const handleSearch = (v: string) => {
    setSearch(v);
    setPage(1);
  };

  const handleCategory = (v: string) => {
    setCategoryFilter(v);
    setPage(1);
  };

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">News Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">Manage, publish, and organise all articles</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-colors whitespace-nowrap">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Create Article
        </button>
      </div>

      {/* ── Stat Pills ──────────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-2">
        <StatPill label="Total Articles" value="12,540" color="bg-white border-slate-200 text-slate-700" />
        <StatPill label="Published" value="9,812" color="bg-emerald-50 border-emerald-200 text-emerald-700" />
        <StatPill label="Drafts" value="1,406" color="bg-amber-50 border-amber-200 text-amber-700" />
        <StatPill label="Scheduled" value="322" color="bg-blue-50 border-blue-200 text-blue-700" />
      </div>

      {/* ── Main Card ───────────────────────────────────────────────────── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl overflow-hidden">
        {/* Filter Tabs */}
        <div className="border-b border-slate-100 px-6 pt-4">
          <div className="flex gap-1 overflow-x-auto pb-px">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => handleTabChange(tab.value)}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === tab.value
                    ? "border-indigo-600 text-indigo-600 bg-indigo-50/50"
                    : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                }`}
              >
                {tab.label}
                {tab.value !== "all" && (
                  <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === tab.value
                      ? "bg-indigo-100 text-indigo-700"
                      : "bg-slate-100 text-slate-500"
                  }`}>
                    {articles.filter((a) => a.status === tab.value).length}
                  </span>
                )}
                {tab.value === "all" && (
                  <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === "all"
                      ? "bg-indigo-100 text-indigo-700"
                      : "bg-slate-100 text-slate-500"
                  }`}>
                    {articles.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Search + Category Filter */}
        <div className="px-6 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100">
          <div className="relative flex-1 max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search articles or authors..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => handleCategory(e.target.value)}
            className="text-sm border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {["#", "Title", "Category", "Author", "Status", "Views", "Comments", "Date", "Featured", "Actions"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-16 text-center text-slate-400 text-sm">
                    No articles found matching your criteria.
                  </td>
                </tr>
              ) : (
                paginated.map((article) => (
                  <tr
                    key={article.id}
                    className={`group hover:bg-slate-50/80 transition-colors ${
                      article.featured ? "border-l-4 border-l-amber-400" : "border-l-4 border-l-transparent"
                    }`}
                  >
                    {/* # */}
                    <td className="px-4 py-3 text-slate-400 font-mono text-xs">
                      {article.id}
                    </td>

                    {/* Title */}
                    <td className="px-4 py-3 max-w-xs">
                      <p className="font-medium text-slate-800 line-clamp-2 leading-snug">
                        {article.title}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {article.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="text-xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded-lg">
                        {article.category}
                      </span>
                    </td>

                    {/* Author */}
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap text-xs">
                      {article.author}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${STATUS_BADGE[article.status]}`}>
                        {article.status}
                      </span>
                    </td>

                    {/* Views */}
                    <td className="px-4 py-3 text-slate-700 font-medium text-xs whitespace-nowrap">
                      {formatViews(article.views)}
                    </td>

                    {/* Comments */}
                    <td className="px-4 py-3 text-slate-700 text-xs whitespace-nowrap">
                      {article.comments === 0 ? "—" : article.comments.toLocaleString()}
                    </td>

                    {/* Date */}
                    <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">
                      {formatDate(article.date)}
                    </td>

                    {/* Featured Star */}
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => toggleFeatured(article.id)}
                        title={article.featured ? "Remove from featured" : "Mark as featured"}
                        className="transition-transform hover:scale-125"
                      >
                        {article.featured ? (
                          <span className="text-amber-400 text-lg">&#11088;</span>
                        ) : (
                          <span className="text-slate-300 text-lg hover:text-amber-300 transition-colors">&#9734;</span>
                        )}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      {deletingId === article.id ? (
                        <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 rounded-xl px-3 py-1.5 text-xs">
                          <span className="text-red-600 font-medium">Delete?</span>
                          <button
                            onClick={() => confirmDelete(article.id)}
                            className="text-red-600 font-bold hover:text-red-800 underline"
                          >
                            Yes
                          </button>
                          <span className="text-red-300">/</span>
                          <button
                            onClick={() => setDeletingId(null)}
                            className="text-slate-500 hover:text-slate-700 underline"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          {/* Edit */}
                          <button
                            title="Edit article"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                          >
                            <PencilIcon />
                          </button>

                          {/* Publish/Unpublish */}
                          <button
                            title={article.status === "published" ? "Unpublish" : "Publish"}
                            onClick={() => togglePublish(article.id)}
                            className={`p-1.5 rounded-lg transition-colors ${
                              article.status === "published"
                                ? "text-emerald-500 hover:text-amber-600 hover:bg-amber-50"
                                : "text-slate-400 hover:text-emerald-600 hover:bg-emerald-50"
                            }`}
                          >
                            {article.status === "published" ? <EyeOffIcon /> : <EyeIcon />}
                          </button>

                          {/* Delete */}
                          <button
                            title="Delete article"
                            onClick={() => setDeletingId(article.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <TrashIcon />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-100 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}
            </span>
            {" – "}
            <span className="font-semibold text-slate-700">
              {Math.min(page * PAGE_SIZE, filtered.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">{filtered.length}</span> articles
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              &larr; Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .reduce<(number | "...")[]>((acc, p, idx, arr) => {
                if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("...");
                acc.push(p);
                return acc;
              }, [])
              .map((p, i) =>
                p === "..." ? (
                  <span key={`ellipsis-${i}`} className="px-2 text-slate-400 text-xs">&#8230;</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p as number)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                      page === p
                        ? "bg-indigo-600 text-white"
                        : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages || totalPages === 0}
              className="px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
