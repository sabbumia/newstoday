"use client";

import { useState } from "react";
import { recentActivities, Activity } from "@/lib/admin/data";

// ─── Types ────────────────────────────────────────────────────────────────────

type ActivityType = Activity["type"];

// ─── Activity Icon & Color ────────────────────────────────────────────────────

const activityMeta: Record<ActivityType, { icon: string; color: string }> = {
  publish: { icon: "📢", color: "bg-emerald-100 text-emerald-600" },
  create:  { icon: "✏️", color: "bg-indigo-100 text-indigo-600"  },
  edit:    { icon: "🖊️",  color: "bg-sky-100 text-sky-600"        },
  delete:  { icon: "🗑️",  color: "bg-red-100 text-red-600"        },
  comment: { icon: "💬", color: "bg-violet-100 text-violet-600"   },
  login:   { icon: "🔑", color: "bg-amber-100 text-amber-600"     },
  report:  { icon: "🚨", color: "bg-orange-100 text-orange-600"   },
};

// ─── Password Strength ────────────────────────────────────────────────────────

function getPasswordStrength(password: string): {
  level: number;
  label: string;
  color: string;
} {
  if (password.length === 0) return { level: 0, label: "",       color: ""              };
  if (password.length < 6)   return { level: 1, label: "Weak",   color: "bg-red-500"   };
  if (password.length < 10)  return { level: 2, label: "Fair",   color: "bg-amber-500" };
  const hasNum     = /\d/.test(password);
  const hasSym     = /[^a-zA-Z0-9]/.test(password);
  const hasUpper   = /[A-Z]/.test(password);
  const strong     = hasNum && hasSym && hasUpper;
  if (strong)                return { level: 4, label: "Strong",  color: "bg-emerald-500" };
  return                            { level: 3, label: "Good",   color: "bg-sky-500"     };
}

// ─── Toggle Switch ────────────────────────────────────────────────────────────

function Toggle({
  enabled,
  onChange,
}: {
  enabled: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
        enabled ? "bg-indigo-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
          enabled ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

// ─── Sessions ─────────────────────────────────────────────────────────────────

const fakeSessions = [
  {
    id: 1,
    device: "Chrome on macOS",
    location: "New York, US",
    ip: "192.168.1.102",
    lastSeen: "Active now",
    current: true,
    icon: "💻",
  },
  {
    id: 2,
    device: "Firefox on Windows 11",
    location: "London, UK",
    ip: "85.210.45.12",
    lastSeen: "2 hours ago",
    current: false,
    icon: "🖥️",
  },
  {
    id: 3,
    device: "Safari on iPhone 16",
    location: "Toronto, CA",
    ip: "67.43.121.9",
    lastSeen: "Yesterday, 6:42 PM",
    current: false,
    icon: "📱",
  },
];

// ─── Danger Zone ──────────────────────────────────────────────────────────────

function DangerZone() {
  const [confirmStep, setConfirmStep] = useState(false);

  return (
    <div className="bg-white border border-red-100 shadow-sm rounded-2xl p-6">
      <h2 className="text-lg font-bold text-red-600 mb-1 flex items-center gap-2">
        <span>⚠️</span> Danger Zone
      </h2>
      <p className="text-slate-500 text-sm mb-5">
        Irreversible actions that affect your account permanently.
      </p>
      {!confirmStep ? (
        <div className="flex items-center justify-between flex-wrap gap-3 border border-red-100 rounded-xl p-4 bg-red-50">
          <div>
            <p className="font-semibold text-slate-800 text-sm">Deactivate Account</p>
            <p className="text-slate-500 text-xs mt-0.5">
              Deactivate your account and remove access to the admin panel.
            </p>
          </div>
          <button
            onClick={() => setConfirmStep(true)}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-xl transition-colors"
          >
            Deactivate Account
          </button>
        </div>
      ) : (
        <div className="border border-red-300 rounded-xl p-4 bg-red-50 space-y-3">
          <p className="text-sm font-semibold text-red-700">
            Are you sure? This action cannot be undone.
          </p>
          <p className="text-xs text-slate-500">
            Your account will be deactivated and all admin access will be immediately revoked.
          </p>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-xl transition-colors">
              Yes, Deactivate
            </button>
            <button
              onClick={() => setConfirmStep(false)}
              className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-xl border border-slate-200 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminProfilePage() {
  // Profile form state
  const [fullName, setFullName]   = useState("Sazzad Hossain");
  const [email, setEmail]         = useState("sazzad@newstoday.com");
  const [bio, setBio]             = useState(
    "Senior admin & lead technology journalist at NewsToday. Covering AI, space exploration, and the future of computing since 2022."
  );
  const [phone, setPhone]         = useState("+1 (212) 555-0147");
  const [country, setCountry]     = useState("US");
  const [website, setWebsite]     = useState("https://sazzadhossain.vercel.app");
  const [profileSaved, setProfileSaved] = useState(false);

  // Password state
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw]         = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const strength                  = getPasswordStrength(newPw);

  // 2FA
  const [twoFA, setTwoFA] = useState(true);

  // Sessions
  const [sessions, setSessions] = useState(fakeSessions);

  // Activities filtered for Sazzad Hossain
  const myActivities = recentActivities
    .filter((a) => a.user === "Sazzad Hossain")
    .slice(0, 10);

  const handleProfileSave = () => {
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const revokeSession = (id: number) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6 p-6">
      {/* ── Profile Header Card ────────────────────────────────────── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0 shadow-lg">
            SH
          </div>
          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold text-slate-800">{fullName}</h1>
              <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                Admin
              </span>
            </div>
            <p className="text-slate-500 text-sm">{email}</p>
            <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-400">
              <span>🗓 Member since January 15, 2022</span>
              <span>🕐 Last login: 2 min ago</span>
              <span>✅ Verified</span>
            </div>
          </div>
          {/* Quick Stats */}
          <div className="flex gap-6 text-center flex-shrink-0">
            <div>
              <p className="text-xl font-bold text-slate-800">284</p>
              <p className="text-xs text-slate-400">Articles</p>
            </div>
            <div className="border-l border-slate-100 pl-6">
              <p className="text-xl font-bold text-slate-800">1,240</p>
              <p className="text-xs text-slate-400">Comments</p>
            </div>
            <div className="border-l border-slate-100 pl-6">
              <p className="text-xl font-bold text-slate-800">4.2M</p>
              <p className="text-xs text-slate-400">Total Views</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Two-Column Layout ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ── LEFT: Profile Information Form ──────────────────────── */}
        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-5">Profile Information</h2>
          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Country */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Country</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                <option value="US">🇺🇸 United States</option>
                <option value="UK">🇬🇧 United Kingdom</option>
                <option value="CA">🇨🇦 Canada</option>
                <option value="AU">🇦🇺 Australia</option>
                <option value="DE">🇩🇪 Germany</option>
                <option value="FR">🇫🇷 France</option>
                <option value="IN">🇮🇳 India</option>
                <option value="JP">🇯🇵 Japan</option>
              </select>
            </div>

            {/* Website */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Website</label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={handleProfileSave}
              className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
                profileSaved
                  ? "bg-emerald-500 text-white"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white"
              } shadow-sm`}
            >
              {profileSaved ? "✓ Changes Saved!" : "Save Changes"}
            </button>
          </div>
        </div>

        {/* ── RIGHT: Security ─────────────────────────────────────── */}
        <div className="space-y-5">
          {/* Change Password */}
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-5">Change Password</h2>
            <div className="space-y-4">
              {/* Current Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Current Password
                </label>
                <input
                  type="password"
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              {/* New Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                {/* Strength Meter */}
                {newPw.length > 0 && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className={`h-1.5 flex-1 rounded-full transition-colors ${
                            strength.level >= level
                              ? strength.color
                              : "bg-slate-100"
                          }`}
                        />
                      ))}
                    </div>
                    <p className={`text-xs font-medium ${
                      strength.level <= 1 ? "text-red-500"
                      : strength.level === 2 ? "text-amber-500"
                      : strength.level === 3 ? "text-sky-500"
                      : "text-emerald-500"
                    }`}>
                      Password strength: {strength.label}
                    </p>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  placeholder="Confirm new password"
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                    confirmPw && newPw !== confirmPw
                      ? "border-red-300 bg-red-50"
                      : "border-slate-200"
                  }`}
                />
                {confirmPw && newPw !== confirmPw && (
                  <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                )}
              </div>

              <button className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
                Update Password
              </button>
            </div>
          </div>

          {/* 2FA Toggle */}
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-800">Two-Factor Authentication</h3>
                <p className="text-slate-500 text-sm mt-0.5">
                  {twoFA
                    ? "2FA is enabled — your account is extra secure."
                    : "Enable 2FA to add an extra layer of security."}
                </p>
              </div>
              <Toggle enabled={twoFA} onChange={setTwoFA} />
            </div>
            {twoFA && (
              <div className="mt-4 bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-sm text-emerald-700 flex items-center gap-2">
                <span>✅</span>
                Authenticator app connected — Google Authenticator
              </div>
            )}
          </div>

          {/* Active Sessions */}
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-1">Active Sessions</h2>
            <p className="text-slate-500 text-sm mb-4">Devices currently signed into your account</p>
            <div className="space-y-3">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border ${
                    session.current ? "border-indigo-100 bg-indigo-50" : "border-slate-100 bg-slate-50"
                  }`}
                >
                  <span className="text-2xl flex-shrink-0">{session.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-medium text-slate-800 text-sm">{session.device}</p>
                      {session.current && (
                        <span className="text-xs bg-indigo-600 text-white px-2 py-0.5 rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {session.location} · {session.ip}
                    </p>
                    <p className="text-xs text-slate-400">{session.lastSeen}</p>
                  </div>
                  {!session.current && (
                    <button
                      onClick={() => revokeSession(session.id)}
                      className="text-xs font-semibold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors flex-shrink-0"
                    >
                      Revoke
                    </button>
                  )}
                </div>
              ))}
              {sessions.length === 0 && (
                <p className="text-sm text-slate-400 text-center py-4">
                  All other sessions have been revoked.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Danger Zone ────────────────────────────────────────────── */}
      <DangerZone />

      {/* ── Activity Log ───────────────────────────────────────────── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-1">Activity Log</h2>
        <p className="text-slate-500 text-sm mb-5">Your recent actions in the admin panel</p>

        {myActivities.length === 0 ? (
          /* Fallback: show last 10 activities from full list */
          <div className="space-y-1">
            {recentActivities.slice(0, 6).map((activity) => {
              const meta = activityMeta[activity.type];
              return (
                <div
                  key={activity.id}
                  className="flex items-center gap-3 py-3 border-b border-slate-50 last:border-0"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm ${meta.color}`}>
                    {meta.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700">
                      <span className="font-medium">{activity.action}</span>
                      {" — "}
                      <span className="text-slate-500">{activity.target}</span>
                    </p>
                  </div>
                  <span className="text-xs text-slate-400 flex-shrink-0">{activity.time}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-1">
            {myActivities.map((activity) => {
              const meta = activityMeta[activity.type];
              return (
                <div
                  key={activity.id}
                  className="flex items-center gap-3 py-3 border-b border-slate-50 last:border-0"
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm ${meta.color}`}
                  >
                    {meta.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700">
                      <span className="font-medium">{activity.action}</span>
                      {" — "}
                      <span className="text-slate-500">{activity.target}</span>
                    </p>
                  </div>
                  <span className="text-xs text-slate-400 flex-shrink-0">{activity.time}</span>
                </div>
              );
            })}
            {/* Pad with generic admin actions if fewer than 10 */}
            {myActivities.length < 5 &&
              [
                { id: 101, action: "Viewed analytics dashboard",   target: "Analytics Page",          time: "4 hrs ago",   type: "login"   as ActivityType },
                { id: 102, action: "Updated category settings",    target: "Technology Category",      time: "6 hrs ago",   type: "edit"    as ActivityType },
                { id: 103, action: "Approved pending comment",     target: "GPT-5 Article",            time: "8 hrs ago",   type: "comment" as ActivityType },
                { id: 104, action: "Published article",            target: "Artemis IV Lunar Base",    time: "Yesterday",   type: "publish" as ActivityType },
                { id: 105, action: "Created new user account",     target: "Amara Okafor",             time: "2 days ago",  type: "create"  as ActivityType },
                { id: 106, action: "Deleted spam comment",         target: "Spam comment #31",         time: "3 days ago",  type: "delete"  as ActivityType },
                { id: 107, action: "Signed in",                    target: "Admin Panel",              time: "3 days ago",  type: "login"   as ActivityType },
              ].map((activity) => {
                const meta = activityMeta[activity.type];
                return (
                  <div
                    key={activity.id}
                    className="flex items-center gap-3 py-3 border-b border-slate-50 last:border-0"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm ${meta.color}`}
                    >
                      {meta.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-700">
                        <span className="font-medium">{activity.action}</span>
                        {" — "}
                        <span className="text-slate-500">{activity.target}</span>
                      </p>
                    </div>
                    <span className="text-xs text-slate-400 flex-shrink-0">{activity.time}</span>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
