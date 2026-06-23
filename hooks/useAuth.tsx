"use client";

/**
 * hooks/useAuth.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Shared authentication context.
 *
 * - AuthProvider: mount at the root layout. Fetches /api/auth/me ONCE on
 *   mount. All children share this single state — no duplicate requests.
 *
 * - useAuth(): hook consumed by any component that needs auth state.
 *   Returns { user, state, signIn, signOut }.
 *
 *   • signIn(user)  — called by sign-in/sign-up pages after a successful API
 *                     call. Instantly updates the navbar without a page reload.
 *   • signOut()     — calls /api/auth/signout, clears state immediately,
 *                     navigates to home.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useRouter } from "next/navigation";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AuthUser {
  id:    number;
  name:  string;
  email: string;
}

export type AuthState = "loading" | "unauthenticated" | "authenticated";

interface AuthContextValue {
  user:    AuthUser | null;
  state:   AuthState;
  /** Call this immediately after a successful sign-in / sign-up API response */
  signIn:  (user: AuthUser) => void;
  /** Calls the signout API, clears state, navigates to home */
  signOut: () => Promise<void>;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue>({
  user:    null,
  state:   "loading",
  signIn:  () => {},
  signOut: async () => {},
});

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user,  setUser]  = useState<AuthUser | null>(null);
  const [state, setState] = useState<AuthState>("loading");

  // Single fetch on mount — all consumers share this result
  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then(async (res) => {
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setUser(data.user);
            setState("authenticated");
            return;
          }
        }
        setState("unauthenticated");
        setUser(null);
      })
      .catch(() => {
        setState("unauthenticated");
        setUser(null);
      });
  }, []);

  /** Instantly marks the user as authenticated — no extra fetch needed */
  const signIn = useCallback((authenticatedUser: AuthUser) => {
    setUser(authenticatedUser);
    setState("authenticated");
  }, []);

  /** Clears the session cookie and marks the user as unauthenticated */
  const signOut = useCallback(async () => {
    // Update state immediately so the navbar reflects the change at once
    setUser(null);
    setState("unauthenticated");
    try {
      await fetch("/api/auth/signout", { method: "POST" });
    } catch {
      // Swallow errors — cookie will expire anyway
    }
    router.push("/");
    router.refresh();
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, state, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}
