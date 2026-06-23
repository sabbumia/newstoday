/**
 * app/dashboard/page.tsx
 * Protected dashboard — only accessible when authenticated.
 * The middleware.ts redirects unauthenticated users to /auth/signin.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionFromCookies } from "@/lib/session";
import { queryOne } from "@/lib/db";

export const metadata: Metadata = {
  title: "Dashboard - NewsToday",
  description: "Your personal NewsToday dashboard.",
};

interface UserRow {
  id:         number;
  name:       string;
  email:      string;
  created_at: string;
}

export default async function DashboardPage() {
  // Double-check session (middleware already handles the redirect, this is
  // a safe-guard for direct renders and edge-case timing issues)
  const session = await getSessionFromCookies();
  if (!session) redirect("/auth/signin?callbackUrl=/dashboard");

  // Fetch fresh user data from DB
  const user = await queryOne<UserRow>(
    "SELECT id, name, email, created_at FROM users WHERE id = $1",
    [session.userId]
  );

  if (!user) redirect("/auth/signin");

  const joinedDate = new Date(user.created_at).toLocaleDateString("en-US", {
    month: "long",
    day:   "numeric",
    year:  "numeric",
  });

  const initial = user.name.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-[#f7fbff] py-12">
      <div className="container">

        {/* Page header */}
        <div className="mb-10">
          <h1 className="text-[28px] font-semibold text-[#201654]">
            My Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#565872]">
            Welcome back, <span className="font-medium text-[#097bed]">{user.name}</span>!
          </p>
        </div>

        {/* Stats grid */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Profile card */}
          <div className="col-span-full lg:col-span-1 rounded-2xl bg-gradient-to-br from-[#102950] to-[#1c3459] p-6 text-white shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#097bed] text-2xl font-bold">
                {initial}
              </div>
              <div>
                <p className="text-lg font-semibold">{user.name}</p>
                <p className="text-sm text-white/60">{user.email}</p>
              </div>
            </div>
            <div className="mt-6 rounded-xl bg-white/10 px-4 py-3">
              <p className="text-xs text-white/50">Member since</p>
              <p className="mt-0.5 text-sm font-medium">{joinedDate}</p>
            </div>
            <div className="mt-3 rounded-xl bg-white/10 px-4 py-3">
              <p className="text-xs text-white/50">Account ID</p>
              <p className="mt-0.5 font-mono text-sm font-medium">#{user.id.toString().padStart(6, "0")}</p>
            </div>
          </div>

          {/* Quick stats */}
          {[
            { label: "Saved Articles",  value: "0",  icon: "📰", color: "from-[#097bed]/10 to-[#097bed]/5",  border: "border-[#097bed]/20" },
            { label: "Reading Lists",   value: "0",  icon: "📋", color: "from-[#7530ff]/10 to-[#7530ff]/5",  border: "border-[#7530ff]/20" },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl border bg-gradient-to-br ${stat.color} ${stat.border} p-6 shadow-sm`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-3xl font-bold text-[#201654]">{stat.value}</p>
                  <p className="mt-1 text-sm text-[#565872]">{stat.label}</p>
                </div>
                <span className="text-3xl">{stat.icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent activity */}
        <div className="rounded-2xl border border-[#e8eef6] bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-[#201654]">Recent Activity</h2>
          <div className="rounded-xl border border-dashed border-[#c5d4e8] bg-[#f7fbff] py-10 text-center">
            <p className="text-4xl">📭</p>
            <p className="mt-3 text-sm font-medium text-[#565872]">No activity yet</p>
            <p className="mt-1 text-xs text-[#565872]/60">
              Start exploring the news portal and your activity will appear here.
            </p>
            <Link
              href="/"
              className="mt-4 inline-block rounded-lg bg-[#097bed] px-5 py-2 text-sm font-medium text-white transition-all hover:bg-[#0f68c0]"
            >
              Explore News
            </Link>
          </div>
        </div>

        {/* Account settings teaser */}
        <div className="mt-6 rounded-2xl border border-[#e8eef6] bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-[#201654]">Account Settings</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "Change Password",     icon: "🔒", desc: "Update your login credentials" },
              { label: "Email Preferences",   icon: "📧", desc: "Manage newsletter subscriptions" },
              { label: "Notification Settings", icon: "🔔", desc: "Control when we notify you" },
              { label: "Delete Account",      icon: "🗑",  desc: "Permanently remove your account" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                className="flex items-center gap-3 rounded-xl border border-[#e8eef6] bg-[#f7fbff] px-4 py-3 text-left transition-all hover:border-[#097bed]/30 hover:bg-[#097bed]/5"
              >
                <span className="text-xl">{item.icon}</span>
                <div>
                  <p className="text-sm font-medium text-[#201654]">{item.label}</p>
                  <p className="text-xs text-[#565872]">{item.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
