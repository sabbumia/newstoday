"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard",      href: "/admin",               icon: "⊞",  end: true  },
  { label: "News",           href: "/admin/news",           icon: "📰", end: false },
  { label: "Users",          href: "/admin/users",          icon: "👥", end: false },
  { label: "Categories",     href: "/admin/categories",     icon: "🗂",  end: false },
  { label: "Comments",       href: "/admin/comments",       icon: "💬", end: false },
  { label: "Analytics",      href: "/admin/analytics",      icon: "📊", end: false },
  { label: "Notifications",  href: "/admin/notifications",  icon: "🔔", end: false },
];

const bottomItems = [
  { label: "Profile",        href: "/admin/profile",        icon: "👤" },
  { label: "Back to Site",   href: "/",                     icon: "↩" },
];

interface Props {
  open:    boolean;
  onClose: () => void;
}

export function AdminSidebar({ open, onClose }: Props) {
  const pathname = usePathname();

  function isActive(href: string, end: boolean) {
    if (end) return pathname === href;
    return pathname.startsWith(href);
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={[
          "fixed left-0 top-0 z-50 flex h-full w-64 flex-col bg-[#0c1120] transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0",
        ].join(" ")}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            N
          </div>
          <div>
            <p className="text-sm font-semibold text-white">NewsToday</p>
            <p className="text-[10px] text-slate-400">Admin Panel</p>
          </div>
          <button
            onClick={onClose}
            className="ml-auto text-slate-400 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Main Menu
          </p>

          <ul className="space-y-0.5">
            {navItems.map((item) => {
              const active = isActive(item.href, item.end ?? false);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={[
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-150",
                      active
                        ? "bg-indigo-600/20 text-indigo-400 font-medium"
                        : "text-slate-400 hover:bg-white/5 hover:text-white",
                    ].join(" ")}
                  >
                    <span className="text-base leading-none">{item.icon}</span>
                    {item.label}
                    {active && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-400" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="mb-2 mt-6 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Account
          </p>
          <ul className="space-y-0.5">
            {bottomItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 transition-all hover:bg-white/5 hover:text-white"
                >
                  <span className="text-base leading-none">{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Admin Badge */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
              SH
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">Sazzad Hossain</p>
              <p className="text-[11px] text-slate-400">Super Admin</p>
            </div>
            <div className="ml-auto h-2 w-2 rounded-full bg-emerald-400" title="Online" />
          </div>
        </div>
      </aside>
    </>
  );
}
