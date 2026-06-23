"use client";

/**
 * app/auth/signup/page.tsx
 * After a successful sign-up, calls signIn(user) from the shared AuthContext
 * so the navbar updates immediately — no page refresh needed.
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

interface FormErrors {
  name?:            string;
  email?:           string;
  password?:        string;
  confirmPassword?: string;
  general?:         string;
}

export default function SignUpPage() {
  const router = useRouter();
  const { signIn, state } = useAuth();

  const [name,            setName]            = useState("");
  const [email,           setEmail]           = useState("");
  const [password,        setPassword]        = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors,          setErrors]          = useState<FormErrors>({});
  const [loading,         setLoading]         = useState(false);
  const [showPw,          setShowPw]          = useState(false);
  const [showConfirm,     setShowConfirm]     = useState(false);

  // Password strength meter (0–4)
  const strength = (() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  })();
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength] ?? "";
  const strengthColor = ["", "#ef4444", "#f97316", "#eab308", "#22c55e"][strength] ?? "";

  // If already authenticated, redirect to dashboard
  useEffect(() => {
    if (state === "authenticated") {
      router.replace("/dashboard");
    }
  }, [state, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ name, email, password, confirmPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors(data.errors ?? { general: "Sign-up failed. Please try again." });
        return;
      }

      // Update the shared AuthContext immediately — navbar swaps without reload
      signIn(data.user);
      router.push("/dashboard");
    } catch {
      setErrors({ general: "Network error. Please check your connection." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d2140] via-[#102950] to-[#1c3459] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo.png" alt="NewsToday" className="mx-auto h-10" />
          </Link>
          <h1 className="mt-6 text-3xl font-semibold text-white">Create your account</h1>
          <p className="mt-2 text-sm text-white/60">Join NewsToday for free today</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 shadow-2xl">

          {/* General error banner */}
          {errors.general && (
            <div className="mb-5 flex items-start gap-3 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              <span className="mt-0.5 shrink-0">⚠</span>
              <span>{errors.general}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            {/* Name */}
            <div>
              <label htmlFor="signup-name" className="mb-1.5 block text-sm font-medium text-white/80">
                Full name
              </label>
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Smith"
                className={`w-full rounded-lg border bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:ring-2 focus:ring-[#097bed]/60 ${
                  errors.name ? "border-red-400/60" : "border-white/15 focus:border-[#097bed]/50"
                }`}
              />
              {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="signup-email" className="mb-1.5 block text-sm font-medium text-white/80">
                Email address
              </label>
              <input
                id="signup-email"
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
              <label htmlFor="signup-password" className="mb-1.5 block text-sm font-medium text-white/80">
                Password
              </label>
              <div className="relative">
                <input
                  id="signup-password"
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 characters"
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

              {/* Strength meter */}
              {password.length > 0 && (
                <div className="mt-2">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className="h-1 flex-1 rounded-full transition-all duration-300"
                        style={{ backgroundColor: strength >= level ? strengthColor : "rgba(255,255,255,0.1)" }}
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs" style={{ color: strengthColor || "rgba(255,255,255,0.4)" }}>
                    {strengthLabel}
                  </p>
                </div>
              )}
              {errors.password && <p className="mt-1.5 text-xs text-red-400">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="signup-confirm" className="mb-1.5 block text-sm font-medium text-white/80">
                Confirm password
              </label>
              <div className="relative">
                <input
                  id="signup-confirm"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat your password"
                  className={`w-full rounded-lg border bg-white/5 px-4 py-3 pr-11 text-sm text-white placeholder-white/30 outline-none transition-colors focus:ring-2 focus:ring-[#097bed]/60 ${
                    errors.confirmPassword ? "border-red-400/60" : "border-white/15 focus:border-[#097bed]/50"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/40 transition-colors hover:text-white/70"
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? "HIDE" : "SHOW"}
                </button>
              </div>
              {confirmPassword.length > 0 && !errors.confirmPassword && (
                <p className={`mt-1.5 text-xs ${password === confirmPassword ? "text-green-400" : "text-red-400"}`}>
                  {password === confirmPassword ? "✓ Passwords match" : "✗ Passwords don't match"}
                </p>
              )}
              {errors.confirmPassword && <p className="mt-1.5 text-xs text-red-400">{errors.confirmPassword}</p>}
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
                  Creating account…
                </span>
              ) : "Create Account"}
            </button>

            <p className="text-center text-xs text-white/30">
              By signing up, you agree to our{" "}
              <Link href="#" className="text-white/50 hover:text-white transition-colors">Terms of Service</Link>
              {" "}and{" "}
              <Link href="#" className="text-white/50 hover:text-white transition-colors">Privacy Policy</Link>.
            </p>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-transparent px-4 text-white/40">Already have an account?</span>
            </div>
          </div>

          <Link
            href="/auth/signin"
            className="flex w-full items-center justify-center rounded-lg border border-white/20 py-3 text-sm font-medium text-white/80 transition-all hover:border-white/40 hover:bg-white/5 hover:text-white"
          >
            Sign In instead →
          </Link>
        </div>

        <p className="mt-6 text-center text-xs text-white/30">
          © {new Date().getFullYear()} NewsToday. All rights reserved.
        </p>
      </div>
    </div>
  );
}
