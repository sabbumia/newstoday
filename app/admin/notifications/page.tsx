"use client";

import { useState } from "react";
import { notifications, AdminNotification } from "@/lib/admin/data";

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab = "all" | "sent" | "scheduled" | "draft";
type NotifType = "info" | "warning" | "success" | "error";
type SendMode = "now" | "schedule";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const typeBadge: Record<NotifType, { label: string; classes: string }> = {
  info:    { label: "Info",    classes: "bg-sky-50 text-sky-600 border border-sky-200"         },
  warning: { label: "Warning", classes: "bg-amber-50 text-amber-600 border border-amber-200"   },
  success: { label: "Success", classes: "bg-emerald-50 text-emerald-600 border border-emerald-200" },
  error:   { label: "Error",   classes: "bg-red-50 text-red-600 border border-red-200"         },
};

const statusBadge: Record<AdminNotification["status"], { label: string; classes: string }> = {
  sent:      { label: "Sent",      classes: "bg-emerald-50 text-emerald-700" },
  scheduled: { label: "Scheduled", classes: "bg-amber-50 text-amber-700"    },
  draft:     { label: "Draft",     classes: "bg-slate-100 text-slate-600"   },
};

// ─── Template Data ────────────────────────────────────────────────────────────

const templates = [
  {
    id: 1,
    icon: "📰",
    title: "Breaking News Alert",
    description: "Instant push for major breaking stories to all subscribers.",
    type: "info" as NotifType,
  },
  {
    id: 2,
    icon: "📬",
    title: "Weekly Newsletter",
    description: "Curated weekly digest of top stories across all categories.",
    type: "info" as NotifType,
  },
  {
    id: 3,
    icon: "🎉",
    title: "Feature Announcement",
    description: "Announce new platform features and improvements to users.",
    type: "success" as NotifType,
  },
  {
    id: 4,
    icon: "⚠️",
    title: "System Maintenance",
    description: "Alert users about scheduled downtime or maintenance windows.",
    type: "warning" as NotifType,
  },
];

// ─── Notification Card ────────────────────────────────────────────────────────

function NotificationCard({ notif }: { notif: AdminNotification }) {
  const type = typeBadge[notif.type];
  const status = statusBadge[notif.status];
  const openRate = notif.opens > 0 ? ((notif.clicks / notif.opens) * 100).toFixed(1) : "—";

  return (
    <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-start gap-3">
        {/* Left: Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h3 className="font-semibold text-slate-800 text-base">{notif.title}</h3>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${type.classes}`}>
              {type.label}
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${status.classes}`}>
              {status.label}
            </span>
          </div>
          <p className="text-sm text-slate-500 line-clamp-2 mb-3">{notif.message}</p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span>🎯 {notif.targets}</span>
            {notif.sent && <span>🕐 {notif.sent}</span>}
          </div>
        </div>

        {/* Right: Stats */}
        {notif.status === "sent" && (
          <div className="flex sm:flex-col gap-4 sm:gap-2 sm:items-end sm:text-right flex-shrink-0">
            <div>
              <p className="text-xs text-slate-400">Opens</p>
              <p className="text-sm font-bold text-slate-800">{notif.opens.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Clicks</p>
              <p className="text-sm font-bold text-slate-800">{notif.clicks.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Open Rate</p>
              <p className="text-sm font-bold text-indigo-600">{openRate}%</p>
            </div>
          </div>
        )}
        {notif.status !== "sent" && (
          <div className="flex gap-2 flex-shrink-0">
            <button className="text-xs px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-medium transition-colors">
              Edit
            </button>
            {notif.status === "scheduled" && (
              <button className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 font-medium transition-colors">
                Cancel
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Create Form ──────────────────────────────────────────────────────────────

function CreateNotificationForm({ onClose }: { onClose: () => void }) {
  const [formTitle, setFormTitle]   = useState("");
  const [message, setMessage]       = useState("");
  const [type, setType]             = useState<NotifType>("info");
  const [target, setTarget]         = useState("All Users");
  const [sendMode, setSendMode]     = useState<SendMode>("now");
  const [scheduleAt, setScheduleAt] = useState("");

  const typeOptions: { value: NotifType; label: string; color: string }[] = [
    { value: "info",    label: "Info",    color: "text-sky-600"     },
    { value: "success", label: "Success", color: "text-emerald-600" },
    { value: "warning", label: "Warning", color: "text-amber-600"   },
    { value: "error",   label: "Error",   color: "text-red-600"     },
  ];

  return (
    <div className="bg-white border border-indigo-100 shadow-lg rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold text-slate-800">Create Notification</h2>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 text-xl leading-none"
        >
          ✕
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Title */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Title</label>
          <input
            type="text"
            value={formTitle}
            onChange={(e) => setFormTitle(e.target.value)}
            placeholder="Notification title…"
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Message */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write the notification message…"
            rows={3}
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
          />
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
          <div className="flex flex-wrap gap-3">
            {typeOptions.map((opt) => (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="notif-type"
                  value={opt.value}
                  checked={type === opt.value}
                  onChange={() => setType(opt.value)}
                  className="accent-indigo-600"
                />
                <span className={`text-sm font-medium ${opt.color}`}>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Target Audience */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Target Audience
          </label>
          <select
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          >
            <option>All Users</option>
            <option>Subscribers</option>
            <option>Tech Fans</option>
            <option>Sports Fans</option>
            <option>Premium Members</option>
            <option>Suspended</option>
          </select>
        </div>

        {/* Send Mode */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-2">Send</label>
          <div className="flex gap-5">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="send-mode"
                value="now"
                checked={sendMode === "now"}
                onChange={() => setSendMode("now")}
                className="accent-indigo-600"
              />
              <span className="text-sm font-medium text-slate-700">Send Now</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="send-mode"
                value="schedule"
                checked={sendMode === "schedule"}
                onChange={() => setSendMode("schedule")}
                className="accent-indigo-600"
              />
              <span className="text-sm font-medium text-slate-700">Schedule</span>
            </label>
          </div>
          {sendMode === "schedule" && (
            <div className="mt-3">
              <input
                type="datetime-local"
                value={scheduleAt}
                onChange={(e) => setScheduleAt(e.target.value)}
                className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 mt-5 pt-5 border-t border-slate-100">
        <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
          {sendMode === "now" ? "🚀 Send Now" : "📅 Schedule"}
        </button>
        <button
          onClick={() => {/* save as draft */}}
          className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-colors"
        >
          Save as Draft
        </button>
        <button
          onClick={onClose}
          className="ml-auto px-4 py-2.5 text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function NotificationsPage() {
  const [tab, setTab]             = useState<Tab>("all");
  const [showForm, setShowForm]   = useState(false);

  const tabs: { label: string; value: Tab; count: number }[] = [
    { label: "All",       value: "all",       count: notifications.length },
    { label: "Sent",      value: "sent",      count: notifications.filter((n) => n.status === "sent").length },
    { label: "Scheduled", value: "scheduled", count: notifications.filter((n) => n.status === "scheduled").length },
    { label: "Draft",     value: "draft",     count: notifications.filter((n) => n.status === "draft").length },
  ];

  const filtered =
    tab === "all"
      ? notifications
      : notifications.filter((n) => n.status === tab);

  // Aggregate stats
  const totalSent  = notifications.filter((n) => n.status === "sent").length;
  const totalOpens = notifications.reduce((s, n) => s + n.opens, 0);
  const totalClicks = notifications.reduce((s, n) => s + n.clicks, 0);
  const avgOpenRate =
    totalOpens > 0 ? ((totalClicks / totalOpens) * 100).toFixed(1) : "0";

  return (
    <div className="space-y-6 p-6">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Notifications Center</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Manage and send push notifications to your audience.
          </p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-colors self-start"
        >
          <span className="text-lg leading-none">+</span>
          Create Notification
        </button>
      </div>

      {/* ── Quick Stats ────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Total Sent",   value: totalSent,              icon: "📤", color: "text-indigo-600"  },
          { label: "Total Opens",  value: totalOpens.toLocaleString(), icon: "👁",  color: "text-sky-600"    },
          { label: "Total Clicks", value: totalClicks.toLocaleString(), icon: "🖱️",  color: "text-emerald-600" },
          { label: "Avg. Open Rate", value: `${avgOpenRate}%`,    icon: "📊", color: "text-amber-600"   },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border border-slate-100 shadow-sm rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 text-xs font-medium">{stat.label}</span>
              <span className="text-xl">{stat.icon}</span>
            </div>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* ── Create Form (collapsible) ──────────────────────────────── */}
      {showForm && (
        <CreateNotificationForm onClose={() => setShowForm(false)} />
      )}

      {/* ── Tab Filter ─────────────────────────────────────────────── */}
      <div className="flex items-center gap-1 bg-white border border-slate-100 shadow-sm rounded-2xl p-1.5 w-fit">
        {tabs.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              tab === t.value
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            {t.label}
            <span
              className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                tab === t.value ? "bg-indigo-500 text-white" : "bg-slate-100 text-slate-500"
              }`}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* ── Notification Cards ─────────────────────────────────────── */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-12 text-center">
            <p className="text-slate-400 text-sm">No notifications in this category.</p>
          </div>
        ) : (
          filtered.map((n) => <NotificationCard key={n.id} notif={n} />)
        )}
      </div>

      {/* ── Templates Section ──────────────────────────────────────── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-1">Push Notification Templates</h2>
        <p className="text-slate-500 text-sm mb-5">
          Start from a pre-built template to save time.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {templates.map((tpl) => {
            const badge = typeBadge[tpl.type];
            return (
              <div
                key={tpl.id}
                className="border border-slate-100 rounded-xl p-4 hover:border-indigo-200 hover:shadow-sm transition-all flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-3xl">{tpl.icon}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${badge.classes}`}>
                    {badge.label}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 text-sm mb-1">{tpl.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{tpl.description}</p>
                </div>
                <button
                  onClick={() => setShowForm(true)}
                  className="mt-auto text-xs font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-2 rounded-lg transition-colors"
                >
                  Use Template
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
