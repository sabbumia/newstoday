"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { quickStats } from "@/lib/admin/data";

const crumbMap: Record<string, string> = {
  "/admin":              "Dashboard",
  "/admin/news":         "News Management",
  "/admin/users":        "User Management",
  "/admin/categories":   "Categories",
  "/admin/comments":     "Comment Moderation",
  "/admin/analytics":    "Analytics & Reports",
  "/admin/notifications":"Notifications",
  "/admin/profile":      "Admin Profile",
};

interface Props {
  onMenuOpen: () => void;
}

export function AdminHeader({ onMenuOpen }: Props) {
  const pathname    = usePathname();
  const [bell, setBell] = useState(false);
  const [search, setSearch] = useState("");

  const title = crumbMap[pathname] ?? "Admin";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-slate-200 bg-white px-4 lg:px-6">
      {/* Hamburger (mobile) */}
      <button
        onClick={onMenuOpen}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 lg:hidden"
        aria-label="Open menu"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
          <rect y="2"  width="18" height="2" rx="1" />
          <rect y="8"  width="18" height="2" rx="1" />
          <rect y="14" width="18" height="2" rx="1" />
        </svg>
      </button>

      {/* Page title */}
      <div className="hidden lg:block">
        <h1 className="text-[15px] font-semibold text-slate-800">{title}</h1>
        <p className="text-[11px] text-slate-400">
          Admin Panel &rsaquo; {title}
        </p>
      </div>

      {/* Search */}
      <div className="relative mx-auto hidden w-full max-w-sm md:block">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search articles, users, comments…"
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-8 pr-4 text-sm text-slate-700 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Quick stats pills */}
        <div className="hidden items-center gap-2 xl:flex">
          <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {quickStats.publishedToday} published today
          </span>
          {quickStats.pendingComments > 0 && (
            <span className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-medium text-amber-700">
              ⏳ {quickStats.pendingComments} pending
            </span>
          )}
        </div>

        {/* Bell */}
        <div className="relative">
          <button
            onClick={() => setBell(!bell)}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100"
            aria-label="Notifications"
          >
            🔔
            {quickStats.reportedContent > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2 items-center justify-center rounded-full bg-red-500 text-[8px] text-white" />
            )}
          </button>

          {bell && (
            <div className="absolute right-0 top-11 w-80 rounded-xl border border-slate-200 bg-white shadow-2xl shadow-slate-200">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <p className="text-sm font-semibold text-slate-800">Notifications</p>
                <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-medium text-red-600">
                  {quickStats.pendingComments + quickStats.reportedContent} new
                </span>
              </div>
              <ul className="max-h-72 divide-y divide-slate-50 overflow-y-auto">
                <li className="flex gap-3 px-4 py-3 hover:bg-slate-50">
                  <span className="mt-0.5 text-base">⚠️</span>
                  <div>
                    <p className="text-xs font-medium text-slate-800">{quickStats.reportedContent} comments reported</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">Requires moderation review</p>
                  </div>
                </li>
                <li className="flex gap-3 px-4 py-3 hover:bg-slate-50">
                  <span className="mt-0.5 text-base">💬</span>
                  <div>
                    <p className="text-xs font-medium text-slate-800">{quickStats.pendingComments} comments awaiting approval</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">Review in Comment Moderation</p>
                  </div>
                </li>
                <li className="flex gap-3 px-4 py-3 hover:bg-slate-50">
                  <span className="mt-0.5 text-base">👤</span>
                  <div>
                    <p className="text-xs font-medium text-slate-800">{quickStats.newSignups} new signups today</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">Trending 14% above average</p>
                  </div>
                </li>
              </ul>
              <div className="border-t border-slate-100 px-4 py-2">
                <Link href="/admin/notifications" onClick={() => setBell(false)} className="block text-center text-xs font-medium text-indigo-600 hover:text-indigo-700">
                  View all notifications →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Avatar */}
        <Link href="/admin/profile">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white hover:bg-indigo-700 transition">
            SA
          </div>
        </Link>
      </div>
    </header>
  );
}
