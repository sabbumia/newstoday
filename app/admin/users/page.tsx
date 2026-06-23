"use client";

import { useState, useMemo } from "react";
import { users, AdminUser, UserRole, UserStatus } from "@/lib/admin/data";

// ─── Constants ────────────────────────────────────────────────────────────────

const ROLE_OPTIONS: { label: string; value: UserRole | "all" }[] = [
  { label: "All Roles", value: "all" },
  { label: "Admin", value: "admin" },
  { label: "Editor", value: "editor" },
  { label: "Moderator", value: "moderator" },
  { label: "User", value: "user" },
];

const STATUS_OPTIONS: { label: string; value: UserStatus | "all" }[] = [
  { label: "All Statuses", value: "all" },
  { label: "Active", value: "active" },
  { label: "Suspended", value: "suspended" },
  { label: "Pending", value: "pending" },
  { label: "Banned", value: "banned" },
];

const ROLE_COLORS: Record<UserRole, { avatar: string; badge: string }> = {
  admin:     { avatar: "bg-indigo-600 text-white",  badge: "bg-indigo-100 text-indigo-700" },
  editor:    { avatar: "bg-violet-600 text-white",  badge: "bg-violet-100 text-violet-700" },
  moderator: { avatar: "bg-sky-600 text-white",     badge: "bg-sky-100 text-sky-700" },
  user:      { avatar: "bg-slate-500 text-white",   badge: "bg-slate-100 text-slate-600" },
};

const STATUS_CONFIG: Record<UserStatus, { dot: string; text: string; label: string }> = {
  active:    { dot: "bg-emerald-500", text: "text-emerald-700", label: "Active" },
  suspended: { dot: "bg-amber-500",   text: "text-amber-700",   label: "Suspended" },
  pending:   { dot: "bg-blue-500",    text: "text-blue-700",    label: "Pending" },
  banned:    { dot: "bg-red-500",     text: "text-red-700",     label: "Banned" },
};

const PAGE_SIZE = 10;

// ─── Activity log snippets per user (keyed by user id) ───────────────────────
const USER_ACTIVITY_LOG: Record<number, { action: string; time: string; type: string }[]> = {
  1: [
    { action: "Published article: OpenAI Unveils GPT-5", time: "2 min ago", type: "publish" },
    { action: "Created new user: Amara Okafor", time: "3 hrs ago", type: "create" },
    { action: "Updated site settings", time: "Yesterday", type: "edit" },
  ],
  2: [
    { action: "Created new draft: Bitcoin Crosses $150,000", time: "24 min ago", type: "create" },
    { action: "Edited article: Global Markets Rally", time: "2 hrs ago", type: "edit" },
    { action: "Signed in from Canada", time: "2 hrs ago", type: "login" },
  ],
  3: [
    { action: "Published: Mediterranean Diet Research", time: "2 hrs ago", type: "publish" },
    { action: "Submitted article for review", time: "Yesterday", type: "edit" },
    { action: "Updated profile bio", time: "3 days ago", type: "edit" },
  ],
  4: [
    { action: "Edited article: World Cup 2026 Qualifier", time: "1 hr ago", type: "edit" },
    { action: "Commented on Champions League article", time: "5 hrs ago", type: "comment" },
    { action: "Scheduled Tour de France piece", time: "Yesterday", type: "create" },
  ],
  5: [
    { action: "Signed in to Admin Panel", time: "32 min ago", type: "login" },
    { action: "Approved comment on GPT-5 article", time: "3.5 hrs ago", type: "comment" },
    { action: "Rejected spam comment #47", time: "Yesterday", type: "delete" },
  ],
};

function getActivityLog(userId: number) {
  return USER_ACTIVITY_LOG[userId] ?? [
    { action: "Viewed article: Apple WWDC 2026", time: "2 days ago", type: "view" },
    { action: "Commented on Champions League article", time: "3 days ago", type: "comment" },
    { action: "Signed in from browser", time: "4 days ago", type: "login" },
  ];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(d: string): string {
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// ─── Icons ────────────────────────────────────────────────────────────────────

function ChevronDownIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`w-4 h-4 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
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

// ─── Activity Type Icon ───────────────────────────────────────────────────────

function ActivityDot({ type }: { type: string }) {
  const colors: Record<string, string> = {
    publish: "bg-emerald-500",
    create:  "bg-indigo-500",
    edit:    "bg-violet-500",
    delete:  "bg-red-500",
    comment: "bg-amber-500",
    login:   "bg-sky-500",
    report:  "bg-rose-500",
    view:    "bg-slate-400",
  };
  return (
    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${colors[type] ?? "bg-slate-300"}`} />
  );
}

// ─── User Row ─────────────────────────────────────────────────────────────────

function UserRow({
  user,
  isExpanded,
  onToggleExpand,
  onToggleStatus,
  onChangeRole,
}: {
  user: AdminUser;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onToggleStatus: (id: number) => void;
  onChangeRole: (id: number, role: UserRole) => void;
}) {
  const role = ROLE_COLORS[user.role];
  const status = STATUS_CONFIG[user.status];
  const log = getActivityLog(user.id);

  return (
    <>
      <tr
        onClick={onToggleExpand}
        className={`group cursor-pointer transition-colors hover:bg-slate-50/80 ${
          isExpanded ? "bg-indigo-50/30" : ""
        }`}
      >
        {/* Avatar + Name + Email */}
        <td className="px-4 py-3">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${role.avatar}`}>
              {user.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
              <p className="text-xs text-slate-400 truncate">{user.email}</p>
            </div>
          </div>
        </td>

        {/* Role */}
        <td className="px-4 py-3">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${role.badge}`}>
            {user.role}
          </span>
        </td>

        {/* Status */}
        <td className="px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${status.dot}`} />
            <span className={`text-xs font-medium ${status.text}`}>{status.label}</span>
          </div>
        </td>

        {/* Articles */}
        <td className="px-4 py-3 text-xs text-slate-700 font-medium">
          {user.articles === 0 ? <span className="text-slate-300">—</span> : user.articles.toLocaleString()}
        </td>

        {/* Comments */}
        <td className="px-4 py-3 text-xs text-slate-700">
          {user.comments.toLocaleString()}
        </td>

        {/* Country */}
        <td className="px-4 py-3 text-xs text-slate-500">
          {user.country}
        </td>

        {/* Joined */}
        <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
          {formatDate(user.joined)}
        </td>

        {/* Last Active */}
        <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
          {user.lastActive}
        </td>

        {/* Verified */}
        <td className="px-4 py-3 text-center">
          {user.verified ? (
            <span className="text-emerald-600 font-bold text-base" title="Verified">&#10003;</span>
          ) : (
            <span className="text-slate-300 font-bold text-base" title="Not verified">&#10007;</span>
          )}
        </td>

        {/* Actions */}
        <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center gap-1.5">
            {/* View Profile */}
            <button className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors whitespace-nowrap">
              <UserIcon />
              Profile
            </button>

            {/* Suspend/Activate */}
            <button
              onClick={() => onToggleStatus(user.id)}
              className={`text-xs px-2.5 py-1.5 rounded-lg border transition-colors whitespace-nowrap ${
                user.status === "active"
                  ? "border-amber-200 text-amber-700 bg-amber-50 hover:bg-amber-100"
                  : user.status === "suspended"
                  ? "border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
                  : "border-slate-200 text-slate-600 bg-slate-50 hover:bg-slate-100"
              }`}
            >
              {user.status === "active" ? "Suspend" : user.status === "suspended" ? "Activate" : "Manage"}
            </button>

            {/* Change Role */}
            <select
              value={user.role}
              onChange={(e) => onChangeRole(user.id, e.target.value as UserRole)}
              className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 bg-slate-50 text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-300 transition"
            >
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="moderator">Moderator</option>
              <option value="user">User</option>
            </select>

            {/* Expand chevron */}
            <ChevronDownIcon open={isExpanded} />
          </div>
        </td>
      </tr>

      {/* Expanded Detail Row */}
      {isExpanded && (
        <tr>
          <td colSpan={10} className="px-0 py-0">
            <div className="mx-4 mb-4 mt-1 bg-gradient-to-r from-indigo-50/60 to-violet-50/40 border border-indigo-100 rounded-2xl p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-8">
                {/* User summary */}
                <div className="flex-shrink-0">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold ${role.avatar}`}>
                      {user.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                      <p className="text-xs text-slate-400 mt-0.5">Member since {formatDate(user.joined)}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-white rounded-xl px-3 py-2 border border-slate-100">
                      <p className="text-slate-400">Articles</p>
                      <p className="font-bold text-slate-700 text-base">{user.articles}</p>
                    </div>
                    <div className="bg-white rounded-xl px-3 py-2 border border-slate-100">
                      <p className="text-slate-400">Comments</p>
                      <p className="font-bold text-slate-700 text-base">{user.comments.toLocaleString()}</p>
                    </div>
                    <div className="bg-white rounded-xl px-3 py-2 border border-slate-100">
                      <p className="text-slate-400">Country</p>
                      <p className="font-bold text-slate-700">{user.country}</p>
                    </div>
                    <div className="bg-white rounded-xl px-3 py-2 border border-slate-100">
                      <p className="text-slate-400">Last Active</p>
                      <p className="font-bold text-slate-700">{user.lastActive}</p>
                    </div>
                  </div>
                </div>

                {/* Recent activity */}
                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2.5">
                    Recent Activity
                  </p>
                  <div className="space-y-2">
                    {log.map((entry, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 bg-white border border-slate-100 rounded-xl px-3 py-2.5">
                        <ActivityDot type={entry.type} />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-slate-700 truncate">{entry.action}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{entry.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function UserManagementPage() {
  const [userList, setUserList] = useState<AdminUser[]>(users);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");
  const [statusFilter, setStatusFilter] = useState<UserStatus | "all">("all");
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // ── Filtered data ──────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return userList.filter((u) => {
      const matchSearch =
        search === "" ||
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());
      const matchRole = roleFilter === "all" || u.role === roleFilter;
      const matchStatus = statusFilter === "all" || u.status === statusFilter;
      return matchSearch && matchRole && matchStatus;
    });
  }, [userList, search, roleFilter, statusFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // ── Actions ────────────────────────────────────────────────────────────────
  const toggleStatus = (id: number) => {
    setUserList((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        return {
          ...u,
          status: u.status === "active" ? "suspended" : "active",
        };
      })
    );
  };

  const changeRole = (id: number, role: UserRole) => {
    setUserList((prev) =>
      prev.map((u) => (u.id === id ? { ...u, role } : u))
    );
  };

  const handleSearch = (v: string) => {
    setSearch(v);
    setPage(1);
  };

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">User Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">Manage accounts, roles, and permissions</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-colors whitespace-nowrap">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Invite User
        </button>
      </div>

      {/* ── Stat Pills ──────────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-2">
        <StatPill label="Total Users" value="84,291" color="bg-white border-slate-200 text-slate-700" />
        <StatPill label="Active" value="61,847" color="bg-emerald-50 border-emerald-200 text-emerald-700" />
        <StatPill label="Suspended" value="1,284" color="bg-amber-50 border-amber-200 text-amber-700" />
        <StatPill label="Pending Verification" value="428" color="bg-blue-50 border-blue-200 text-blue-700" />
      </div>

      {/* ── Main Card ───────────────────────────────────────────────────── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl overflow-hidden">
        {/* Filters */}
        <div className="px-6 py-4 flex flex-col gap-3 md:flex-row md:items-center border-b border-slate-100">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
            />
          </div>

          <div className="flex gap-2">
            {/* Role filter */}
            <select
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value as UserRole | "all"); setPage(1); }}
              className="text-sm border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
            >
              {ROLE_OPTIONS.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>

            {/* Status filter */}
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value as UserStatus | "all"); setPage(1); }}
              className="text-sm border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          <p className="text-xs text-slate-400 ml-auto whitespace-nowrap">
            {filtered.length} user{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Hint */}
        <div className="px-6 py-2 bg-slate-50/50 border-b border-slate-100">
          <p className="text-xs text-slate-400">
            &#9432; Click any row to expand the user&apos;s activity log
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {[
                  "User",
                  "Role",
                  "Status",
                  "Articles",
                  "Comments",
                  "Country",
                  "Joined",
                  "Last Active",
                  "Verified",
                  "Actions",
                ].map((h) => (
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
                    No users found matching your criteria.
                  </td>
                </tr>
              ) : (
                paginated.map((user) => (
                  <UserRow
                    key={user.id}
                    user={user}
                    isExpanded={expandedId === user.id}
                    onToggleExpand={() => toggleExpand(user.id)}
                    onToggleStatus={toggleStatus}
                    onChangeRole={changeRole}
                  />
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
            <span className="font-semibold text-slate-700">{filtered.length}</span> users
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
