"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  statsCards, monthlyTraffic, deviceData, categoryPerformance,
  recentActivities, topArticles, quickStats, geoData, weeklyEngagement,
} from "@/lib/admin/data";

// ─── Stat Card ────────────────────────────────────────────────────────────────

const COLOR_MAP: Record<string, { bg: string; text: string; ring: string; badge: string }> = {
  indigo:  { bg: "bg-indigo-50",  text: "text-indigo-600",  ring: "ring-indigo-100",  badge: "bg-indigo-600" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-600", ring: "ring-emerald-100", badge: "bg-emerald-600" },
  violet:  { bg: "bg-violet-50",  text: "text-violet-600",  ring: "ring-violet-100",  badge: "bg-violet-600" },
  sky:     { bg: "bg-sky-50",     text: "text-sky-600",     ring: "ring-sky-100",     badge: "bg-sky-600" },
  amber:   { bg: "bg-amber-50",   text: "text-amber-600",   ring: "ring-amber-100",   badge: "bg-amber-600" },
  rose:    { bg: "bg-rose-50",    text: "text-rose-600",    ring: "ring-rose-100",    badge: "bg-rose-600" },
  orange:  { bg: "bg-orange-50",  text: "text-orange-600",  ring: "ring-orange-100",  badge: "bg-orange-600" },
  teal:    { bg: "bg-teal-50",    text: "text-teal-600",    ring: "ring-teal-100",    badge: "bg-teal-600" },
};

function StatCard({ label, value, change, icon, color }: (typeof statsCards)[0]) {
  const c = (COLOR_MAP[color] ?? COLOR_MAP["indigo"])!;
  const up = change >= 0;
  return (
    <div className="group flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl ring-4 ${c.bg} ${c.ring}`}>
          {icon}
        </div>
        <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${up ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
          {up ? "▲" : "▼"} {Math.abs(change)}%
        </span>
      </div>
      <div>
        <p className="text-2xl font-bold tracking-tight text-slate-900">{value}</p>
        <p className="mt-0.5 text-[13px] text-slate-500">{label}</p>
      </div>
      <p className="text-[11px] text-slate-400">vs last month</p>
    </div>
  );
}

// ─── Activity Item ────────────────────────────────────────────────────────────

const activityColors = {
  publish: "bg-emerald-100 text-emerald-700",
  create:  "bg-indigo-100 text-indigo-700",
  edit:    "bg-blue-100 text-blue-700",
  delete:  "bg-red-100 text-red-700",
  comment: "bg-violet-100 text-violet-700",
  login:   "bg-slate-100 text-slate-700",
  report:  "bg-amber-100 text-amber-700",
} as const;

const activityIcons = {
  publish: "🟢", create: "✨", edit: "✏️", delete: "🗑",
  comment: "💬", login: "🔑", report: "🚩",
} as const;

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const [chartPeriod, setChartPeriod] = useState<"3m" | "6m" | "12m">("12m");

  const slicedTraffic =
    chartPeriod === "3m" ? monthlyTraffic.slice(-3)
    : chartPeriod === "6m" ? monthlyTraffic.slice(-6)
    : monthlyTraffic;

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 p-6 text-white">
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-6 right-16 h-24 w-24 rounded-full bg-white/5" />
        <div className="relative z-10">
          <p className="text-sm font-medium text-indigo-200">Good evening 👋</p>
          <h2 className="mt-1 text-2xl font-bold">Welcome back, Sazzad!</h2>
          <p className="mt-1 text-sm text-indigo-200">
            Here&apos;s what&apos;s happening with NewsToday today.
          </p>
        </div>
        <div className="relative z-10 mt-4 flex flex-wrap gap-4">
          {[
            { label: "Published Today",   value: quickStats.publishedToday,   color: "bg-white/20" },
            { label: "Pending Comments",  value: quickStats.pendingComments,   color: "bg-white/20" },
            { label: "New Signups Today", value: quickStats.newSignups,        color: "bg-white/20" },
            { label: "Reported Content",  value: quickStats.reportedContent,   color: "bg-red-500/40" },
          ].map((s) => (
            <div key={s.label} className={`rounded-xl ${s.color} px-4 py-2 backdrop-blur-sm`}>
              <p className="text-xl font-bold">{s.value}</p>
              <p className="text-[11px] text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {statsCards.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">

        {/* Area Chart — Traffic */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-800">Traffic Overview</h3>
              <p className="text-[12px] text-slate-400">Page views and unique users</p>
            </div>
            <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
              {(["3m", "6m", "12m"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setChartPeriod(p)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${chartPeriod === p ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                >
                  {p === "3m" ? "3 Months" : p === "6m" ? "6 Months" : "12 Months"}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={slicedTraffic}>
              <defs>
                <linearGradient id="gViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#8b5cf6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }}
                formatter={(v) => [typeof v === "number" ? v.toLocaleString() : String(v ?? ""), ""]}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="views" name="Page Views" stroke="#6366f1" strokeWidth={2} fill="url(#gViews)" dot={false} />
              <Area type="monotone" dataKey="users" name="Unique Users" stroke="#8b5cf6" strokeWidth={2} fill="url(#gUsers)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Donut — Device Breakdown */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-slate-800">Device Breakdown</h3>
          <p className="text-[12px] text-slate-400">Audience by device type</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={deviceData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                {deviceData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, ""]} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <ul className="mt-2 space-y-1.5">
            {deviceData.map((d) => (
              <li key={d.name} className="flex items-center justify-between text-[12px]">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-slate-600">{d.name}</span>
                </span>
                <span className="font-medium text-slate-800">{d.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Category Bar + Weekly Engagement */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* Bar Chart — Category Performance */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-slate-800">Category Performance</h3>
          <p className="text-[12px] text-slate-400">Articles published per category</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={categoryPerformance} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
              <Bar dataKey="articles" name="Articles" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="comments" name="Comments" fill="#a5b4fc" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart — Weekly Engagement */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-slate-800">Weekly Engagement</h3>
          <p className="text-[12px] text-slate-400">Comments, shares and likes this week</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyEngagement} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="comments" name="Comments" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="shares"   name="Shares"   fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="likes"    name="Likes"    fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-3">

        {/* Top Articles */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">Top Performing Articles</h3>
            <Link href="/admin/news" className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {topArticles.map((article, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                  #{i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-slate-800">{article.title}</p>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                      style={{ width: `${Math.round((article.views / 118000) * 100)}%` }}
                    />
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[13px] font-semibold text-slate-800">{(article.views / 1000).toFixed(0)}k</p>
                  <p className="text-[11px] text-emerald-600">+{article.growth}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic Overview */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">Top Regions</h3>
            <Link href="/admin/analytics" className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
              Full report →
            </Link>
          </div>
          <div className="space-y-3">
            {geoData.slice(0, 6).map((geo) => (
              <div key={geo.country} className="flex items-center gap-3">
                <span className="text-xl leading-none">{geo.flag}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] font-medium text-slate-700">{geo.country}</p>
                    <p className="text-[12px] font-semibold text-slate-800">{geo.percent}%</p>
                  </div>
                  <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-indigo-400" style={{ width: `${geo.percent}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800">Recent Activity</h3>
          <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-600">Live</span>
        </div>
        <div className="divide-y divide-slate-50">
          {recentActivities.map((act) => {
            const colorClass = activityColors[act.type];
            const icon       = activityIcons[act.type];
            return (
              <div key={act.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm ${colorClass}`}>
                  {icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] text-slate-700">
                    <span className="font-medium text-slate-900">{act.user}</span>{" "}
                    {act.action} —{" "}
                    <span className="text-indigo-600">{act.target}</span>
                  </p>
                </div>
                <span className="shrink-0 text-[11px] text-slate-400">{act.time}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <h3 className="mb-4 font-semibold text-slate-800">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          {[
            { label: "Create Article",    href: "/admin/news",          icon: "📝", color: "bg-indigo-600 text-white hover:bg-indigo-700" },
            { label: "Manage Comments",   href: "/admin/comments",      icon: "💬", color: "bg-violet-600 text-white hover:bg-violet-700" },
            { label: "Add Category",      href: "/admin/categories",    icon: "🗂",  color: "bg-emerald-600 text-white hover:bg-emerald-700" },
            { label: "View Users",        href: "/admin/users",         icon: "👥", color: "bg-sky-600 text-white hover:bg-sky-700" },
            { label: "Send Notification", href: "/admin/notifications", icon: "🔔", color: "bg-amber-500 text-white hover:bg-amber-600" },
            { label: "Analytics",         href: "/admin/analytics",     icon: "📊", color: "bg-rose-600 text-white hover:bg-rose-700" },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-150 ${action.color}`}
            >
              <span>{action.icon}</span>
              {action.label}
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
