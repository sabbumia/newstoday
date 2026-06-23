"use client";

import { useState, useMemo } from "react";
import { comments as initialComments, AdminComment, CommentStatus } from "@/lib/admin/data";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function timeAgo(dateStr: string): string {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

const AVATAR_BG: Record<string, string> = {
  A: "bg-violet-500", B: "bg-blue-500", C: "bg-cyan-500", D: "bg-teal-500",
  E: "bg-emerald-500", F: "bg-green-500", G: "bg-lime-600", H: "bg-yellow-500",
  I: "bg-amber-500", J: "bg-orange-500", K: "bg-red-500", L: "bg-rose-500",
  M: "bg-pink-500", N: "bg-fuchsia-500", O: "bg-purple-500", P: "bg-indigo-500",
  Q: "bg-sky-500", R: "bg-blue-600", S: "bg-slate-500", T: "bg-zinc-500",
  U: "bg-violet-600", V: "bg-teal-600", W: "bg-emerald-600", X: "bg-orange-600",
  Y: "bg-pink-600", Z: "bg-cyan-600",
};

function avatarBg(name: string): string {
  const first = (name[0] ?? "A").toUpperCase();
  return AVATAR_BG[first] ?? "bg-indigo-500";
}

const STATUS_CFG: Record<CommentStatus, { label: string; cls: string }> = {
  approved: { label: "Approved", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  pending:  { label: "Pending",  cls: "bg-amber-50 text-amber-700 border-amber-200"       },
  rejected: { label: "Rejected", cls: "bg-red-50 text-red-700 border-red-200"             },
  spam:     { label: "Spam",     cls: "bg-slate-100 text-slate-500 border-slate-200"       },
};

const CAT_CLS: Record<string, string> = {
  Technology: "bg-indigo-100 text-indigo-700",
  Business:   "bg-amber-100 text-amber-700",
  Sports:     "bg-emerald-100 text-emerald-700",
  Health:     "bg-sky-100 text-sky-700",
  Fashion:    "bg-pink-100 text-pink-700",
  Food:       "bg-orange-100 text-orange-700",
  Lifestyle:  "bg-purple-100 text-purple-700",
  General:    "bg-slate-100 text-slate-600",
};

// ─── Comment Card ─────────────────────────────────────────────────────────────

interface NormalizedComment extends AdminComment {
  author: string;
}

interface CommentCardProps {
  comment: NormalizedComment;
  onApprove: (id: number) => void;
  onReject:  (id: number) => void;
  onSpam:    (id: number) => void;
  onDelete:  (id: number) => void;
}

function CommentCard({ comment, onApprove, onReject, onSpam, onDelete }: CommentCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const TRUNCATE = 160;
  const isLong = comment.content.length > TRUNCATE;
  const displayText =
    isLong && !expanded ? comment.content.slice(0, TRUNCATE) + "..." : comment.content;

  const sc = STATUS_CFG[comment.status];
  const catCls = CAT_CLS[comment.category] ?? "bg-slate-100 text-slate-600";

  return (
    <div
      className={
        "bg-white rounded-2xl shadow-sm overflow-hidden transition-colors border " +
        (comment.reported ? "border-amber-300" : "border-slate-100")
      }
    >
      {/* Reported banner */}
      {comment.reported && (
        <div className="bg-amber-50 border-b border-amber-200 px-5 py-2 flex items-center gap-2">
          <span className="text-amber-500 text-sm font-bold">!</span>
          <span className="text-xs font-semibold text-amber-700">
            Reported by users — review required
          </span>
        </div>
      )}

      <div className="p-5">
        {/* Author + status row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={
                "w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold " +
                avatarBg(comment.author)
              }
            >
              {getInitials(comment.author)}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-slate-800 text-sm truncate">{comment.author}</p>
              <p className="text-xs text-slate-400 truncate">{comment.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span className={"px-2.5 py-0.5 rounded-full text-xs font-semibold border " + sc.cls}>
              {sc.label}
            </span>
            <span className="text-xs text-slate-400 whitespace-nowrap">
              {timeAgo(comment.date)}
            </span>
          </div>
        </div>

        {/* Article + category */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="text-slate-400 text-xs">on</span>
          <span className="text-xs font-medium text-indigo-600 hover:underline cursor-pointer truncate max-w-xs">
            {comment.article}
          </span>
          <span className={"px-2 py-0.5 rounded-md text-xs font-medium " + catCls}>
            {comment.category}
          </span>
        </div>

        {/* Comment text */}
        <div
          className={
            "rounded-xl px-4 py-3 text-sm text-slate-700 leading-relaxed mb-3 " +
            (comment.reported ? "bg-amber-50 border border-amber-100" : "bg-slate-50")
          }
        >
          {displayText}
          {isLong && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="ml-1 text-indigo-600 text-xs font-medium hover:underline"
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <span>+</span>
            <span>{comment.likes} likes</span>
          </span>

          <div className="flex items-center gap-1.5 flex-wrap">
            {comment.status !== "approved" && (
              <button
                type="button"
                onClick={() => onApprove(comment.id)}
                className="px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors border border-emerald-200"
              >
                Approve
              </button>
            )}
            {comment.status !== "rejected" && (
              <button
                type="button"
                onClick={() => onReject(comment.id)}
                className="px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors border border-red-200"
              >
                Reject
              </button>
            )}
            {comment.status !== "spam" && (
              <button
                type="button"
                onClick={() => onSpam(comment.id)}
                className="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Spam
              </button>
            )}

            {confirmDelete ? (
              <div className="flex items-center gap-1">
                <span className="text-xs text-red-600 font-semibold">Confirm delete?</span>
                <button
                  type="button"
                  onClick={() => onDelete(comment.id)}
                  className="px-2.5 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="px-2.5 py-1 text-xs font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  No
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="px-3 py-1.5 text-xs font-medium text-slate-500 bg-slate-100 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                title="Delete comment"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ tab }: { tab: string }) {
  const messages: Record<string, { text: string }> = {
    all:      { text: "No comments found." },
    approved: { text: "No approved comments yet." },
    pending:  { text: "No pending comments — inbox clear!" },
    rejected: { text: "No rejected comments." },
    spam:     { text: "Spam folder is empty." },
  };
  const msg = messages[tab] ?? messages.all!;
  const text = msg.text;
  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-16 flex flex-col items-center gap-3">
      <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-3xl">
        {tab === "spam" ? "X" : tab === "pending" ? "?" : "0"}
      </div>
      <p className="text-slate-500 font-medium text-sm">{text}</p>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

type TabKey = "all" | CommentStatus;

const TABS: { key: TabKey; label: string }[] = [
  { key: "all",      label: "All"      },
  { key: "approved", label: "Approved" },
  { key: "pending",  label: "Pending"  },
  { key: "rejected", label: "Rejected" },
  { key: "spam",     label: "Spam"     },
];

const TAB_BADGE: Record<TabKey, string> = {
  all:      "bg-slate-200 text-slate-700",
  approved: "bg-emerald-100 text-emerald-700",
  pending:  "bg-amber-100 text-amber-700",
  rejected: "bg-red-100 text-red-700",
  spam:     "bg-slate-200 text-slate-500",
};

export default function CommentsPage() {
  const [commentList, setCommentList] = useState<NormalizedComment[]>(() =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (initialComments as any[]).map((c: any) => ({
      ...c,
      author: c.author ?? c.name ?? "Unknown",
    }))
  );

  const [activeTab, setActiveTab] = useState<TabKey>("all");

  const counts = useMemo(() => ({
    all:      commentList.length,
    approved: commentList.filter((c) => c.status === "approved").length,
    pending:  commentList.filter((c) => c.status === "pending").length,
    rejected: commentList.filter((c) => c.status === "rejected").length,
    spam:     commentList.filter((c) => c.status === "spam").length,
  }), [commentList]);

  const reported = useMemo(
    () => commentList.filter((c) => c.reported),
    [commentList]
  );

  const filtered = useMemo(() => {
    if (activeTab === "all") return commentList;
    return commentList.filter((c) => c.status === activeTab);
  }, [commentList, activeTab]);

  function changeStatus(id: number, status: CommentStatus) {
    setCommentList((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
  }

  function deleteComment(id: number) {
    setCommentList((prev) => prev.filter((c) => c.id !== id));
  }

  function approveAllPending() {
    setCommentList((prev) =>
      prev.map((c) => (c.status === "pending" ? { ...c, status: "approved" as CommentStatus } : c))
    );
  }

  function deleteAllSpam() {
    setCommentList((prev) => prev.filter((c) => c.status !== "spam"));
  }

  // For "all" tab: show reported first, then the rest
  const nonReportedAll = filtered.filter((c) => !(activeTab === "all" && c.reported));
  const showReportedSection = activeTab === "all" && reported.length > 0;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8 space-y-6">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Comment Moderation</h1>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            {counts.pending > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold border border-amber-200">
                {counts.pending} pending review
              </span>
            )}
            {reported.length > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-semibold border border-red-200">
                {reported.length} reported
              </span>
            )}
            {counts.spam > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-slate-200 text-slate-600 rounded-full text-xs font-semibold">
                {counts.spam} spam
              </span>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 flex-wrap">
          <button
            type="button"
            onClick={approveAllPending}
            disabled={counts.pending === 0}
            className="px-4 py-2 text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl border border-emerald-200 transition-colors"
          >
            Approve All Pending
          </button>
          <button
            type="button"
            onClick={deleteAllSpam}
            disabled={counts.spam === 0}
            className="px-4 py-2 text-sm font-semibold text-red-700 bg-red-50 hover:bg-red-100 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl border border-red-200 transition-colors"
          >
            Delete All Spam
          </button>
        </div>
      </div>

      {/* ── Stats Row / Filter Tabs ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-1.5 flex flex-wrap gap-1">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={
              "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors " +
              (activeTab === tab.key
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-50")
            }
          >
            {tab.label}
            <span
              className={
                "px-1.5 py-0.5 rounded-full text-xs font-bold " +
                (activeTab === tab.key ? "bg-white/20 text-white" : TAB_BADGE[tab.key])
              }
            >
              {counts[tab.key]}
            </span>
          </button>
        ))}
      </div>

      {/* ── Reported Section ── */}
      {showReportedSection && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <h2 className="text-sm font-bold text-slate-800">Reported Comments</h2>
            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold border border-amber-200">
              {reported.length}
            </span>
          </div>
          <div className="space-y-3">
            {reported.map((comment) => (
              <CommentCard
                key={comment.id}
                comment={comment}
                onApprove={(id) => changeStatus(id, "approved")}
                onReject={(id) => changeStatus(id, "rejected")}
                onSpam={(id) => changeStatus(id, "spam")}
                onDelete={deleteComment}
              />
            ))}
          </div>
          {nonReportedAll.length > 0 && (
            <div className="border-t border-slate-200 pt-4">
              <h2 className="text-sm font-bold text-slate-800 mb-3 px-1">
                All Other Comments
              </h2>
            </div>
          )}
        </div>
      )}

      {/* ── Main Comment List ── */}
      {nonReportedAll.length === 0 && !showReportedSection ? (
        <EmptyState tab={activeTab} />
      ) : nonReportedAll.length === 0 ? null : (
        <div className="space-y-3">
          {nonReportedAll.map((comment) => (
            <CommentCard
              key={comment.id}
              comment={comment}
              onApprove={(id) => changeStatus(id, "approved")}
              onReject={(id) => changeStatus(id, "rejected")}
              onSpam={(id) => changeStatus(id, "spam")}
              onDelete={deleteComment}
            />
          ))}
        </div>
      )}

      {/* Empty state for non-all tabs */}
      {filtered.length === 0 && activeTab !== "all" && <EmptyState tab={activeTab} />}
    </div>
  );
}
