"use client";

/**
 * app/auth/signin/page.tsx
 * After a successful sign-in, calls signIn(user) from the shared AuthContext
 * so the navbar updates immediately — no page refresh needed.
 */

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

// ─── Inner form (uses useSearchParams — must be inside <Suspense>) ────────────

interface FormErrors {
  email?:    string;
  password?: string;
  general?:  string;
}

function SignInForm() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl  = searchParams.get("callbackUrl") ?? "/dashboard";
  const { signIn, state } = useAuth();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [errors,   setErrors]   = useState<FormErrors>({});
  const [loading,  setLoading]  = useState(false);
  const [showPw,   setShowPw]   = useState(false);

  // If already logged in, redirect away immediately
  useEffect(() => {
    if (state === "authenticated") {
      router.replace(callbackUrl);
    }
  }, [state, router, callbackUrl]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signin", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors(data.errors ?? { general: "Sign-in failed. Please try again." });
        return;
      }

      // Update the shared AuthContext immediately — navbar swaps without reload
      signIn(data.user);
      router.push(callbackUrl);
    } catch {
      setErrors({ general: "Network error. Please check your connection." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 shadow-2xl">

      {/* General error banner */}
      {errors.general && (
        <div className="mb-5 flex items-start gap-3 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <span className="mt-0.5 shrink-0">⚠</span>
          <span>{errors.general}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">

        {/* Email */}
        <div>
          <label htmlFor="signin-email" className="mb-1.5 block text-sm font-medium text-white/80">
            Email address
          </label>
          <input
            id="signin-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={`w-full rounded-lg border bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:ring-2 focus:ring-[#097bed]/60 ${
              errors.email ? "border-red-400/60" : "border-white/15 focus:border-[#097bed]/50"
            }`}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
        </div>

        {/* Password */}
        <div>
          <label htmlFor="signin-password" className="mb-1.5 block text-sm font-medium text-white/80">
            Password
          </label>
          <div className="relative">
            <input
              id="signin-password"
              type={showPw ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={`w-full rounded-lg border bg-white/5 px-4 py-3 pr-11 text-sm text-white placeholder-white/30 outline-none transition-colors focus:ring-2 focus:ring-[#097bed]/60 ${
                errors.password ? "border-red-400/60" : "border-white/15 focus:border-[#097bed]/50"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/40 transition-colors hover:text-white/70"
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              {showPw ? "HIDE" : "SHOW"}
            </button>
          </div>
          {errors.password && <p className="mt-1.5 text-xs text-red-400">{errors.password}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#097bed] py-3 text-sm font-semibold text-white transition-all hover:bg-[#0f68c0] focus:outline-none focus:ring-2 focus:ring-[#097bed] focus:ring-offset-2 focus:ring-offset-[#102950] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Signing in…
            </span>
          ) : "Sign In"}
        </button>
      </form>

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-transparent px-4 text-white/40">Don&apos;t have an account?</span>
        </div>
      </div>

      <Link
        href="/auth/signup"
        className="flex w-full items-center justify-center rounded-lg border border-white/20 py-3 text-sm font-medium text-white/80 transition-all hover:border-white/40 hover:bg-white/5 hover:text-white"
      >
        Create a free account →
      </Link>
    </div>
  );
}

// ─── Skeleton shown while Suspense resolves ───────────────────────────────────

function SignInSkeleton() {
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-8 shadow-2xl space-y-5">
      {[1, 2].map((i) => (
        <div key={i}>
          <div className="mb-1.5 h-4 w-24 animate-pulse rounded bg-white/10" />
          <div className="h-12 animate-pulse rounded-lg bg-white/10" />
        </div>
      ))}
      <div className="h-12 animate-pulse rounded-lg bg-[#097bed]/30" />
    </div>
  );
}

// ─── Page shell ───────────────────────────────────────────────────────────────

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d2140] via-[#102950] to-[#1c3459] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo.png" alt="NewsToday" className="mx-auto h-10" />
          </Link>
          <h1 className="mt-6 text-3xl font-semibold text-white">Welcome back</h1>
          <p className="mt-2 text-sm text-white/60">Sign in to your NewsToday account</p>
        </div>

        {/* Suspense wraps the form that uses useSearchParams */}
        <Suspense fallback={<SignInSkeleton />}>
          <SignInForm />
        </Suspense>

        <p className="mt-6 text-center text-xs text-white/30">
          © {new Date().getFullYear()} NewsToday. All rights reserved.
        </p>
      </div>
    </div>
  );
}
