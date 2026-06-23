"use client";

/**
 * components/auth/AuthNavButtons.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Uses the shared AuthContext (useAuth) — no duplicate fetches, instant
 * updates after sign-in / sign-out, state persists across page navigations.
 *
 * AuthNavButtons  — desktop toolbar (right of search bar, hidden on mobile)
 * AuthNavMobile   — mobile nav list item (lg:hidden so it never duplicates
 *                   the desktop buttons on larger viewports)
 * ─────────────────────────────────────────────────────────────────────────────
 */

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

// ─── Desktop (shown right of the search bar on lg+ screens) ──────────────────

export function AuthNavButtons() {
  const { user, state, signOut } = useAuth();

  // Loading skeleton — prevents layout shift
  if (state === "loading") {
    return (
      <div className="ml-3 flex items-center gap-2">
        <div className="h-8 w-16 animate-pulse rounded bg-white/20" />
        <div className="h-8 w-20 animate-pulse rounded bg-white/20" />
      </div>
    );
  }

  // Logged out
  if (state === "unauthenticated") {
    return (
      <div className="ml-3 flex items-center gap-2">
        <Link
          href="/auth/signin"
          className="flex h-9 items-center rounded border border-white/30 px-4 text-sm font-medium text-white transition-all hover:border-white hover:bg-white/10"
        >
          Sign In
        </Link>
        <Link
          href="/auth/signup"
          className="flex h-9 items-center rounded bg-white px-4 text-sm font-medium text-main transition-all hover:bg-white/90"
        >
          Sign Up
        </Link>
      </div>
    );
  }

  // Logged in
  return (
    <div className="ml-3 flex items-center gap-2">
      {/* Avatar initial + name */}
      <span className="flex items-center gap-2 text-sm text-white/90">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-sm font-semibold text-white">
          {user!.name.charAt(0).toUpperCase()}
        </span>
        <span className="hidden max-w-[120px] truncate xl:inline">{user!.name}</span>
      </span>

      {/* Sign Out */}
      <button
        type="button"
        onClick={signOut}
        className="flex h-9 items-center rounded border border-white/30 px-4 text-sm font-medium text-white/90 transition-all hover:border-white/60 hover:bg-white/10"
      >
        Sign Out
      </button>
    </div>
  );
}

// ─── Mobile (inside the hamburger nav list, hidden on lg+ so no duplicates) ──

export function AuthNavMobile() {
  const { user, state, signOut } = useAuth();

  // While loading, render nothing — avoid a flash of empty space in the mobile menu
  if (state === "loading") return null;

  // lg:hidden ensures this NEVER renders on desktop (avoids duplicating AuthNavButtons)
  if (state === "unauthenticated") {
    return (
      <li className="mt-2 border-t border-white/20 pt-2 lg:hidden">
        <Link
          href="/auth/signin"
          className="block py-2 text-[15px] text-white hover:text-yellow"
        >
          Sign In
        </Link>
        <Link
          href="/auth/signup"
          className="block py-2 text-[15px] text-white hover:text-yellow"
        >
          Sign Up
        </Link>
      </li>
    );
  }

  return (
    <li className="mt-2 border-t border-white/20 pt-2 lg:hidden">
      <p className="py-1 text-sm text-white/60">
        Signed in as{" "}
        <span className="font-medium text-white">{user!.name}</span>
      </p>
      <button
        type="button"
        onClick={signOut}
        className="py-2 text-[15px] text-white hover:text-yellow"
      >
        Sign Out
      </button>
    </li>
  );
}
