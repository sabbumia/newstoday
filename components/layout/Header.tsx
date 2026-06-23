"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useScrollState } from "@/hooks/useScrollState";
import { useSearchPopup } from "@/hooks/useSearchPopup";
import { Icon } from "@/components/ui/Icon";
import { mainNav, socialLinks, topbarLinks } from "@/lib/data/nav";
import { AuthNavButtons, AuthNavMobile } from "@/components/auth/AuthNavButtons";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const { isSticky } = useScrollState();
  const { open: openSearch } = useSearchPopup();
  const router = useRouter();
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<number | null>(null);
  const [searchValue, setSearchValue] = useState("");

  const navRef = useRef<HTMLDivElement>(null);
  const navInnerRef = useRef<HTMLElement>(null);
  const [navHeight, setNavHeight] = useState(0);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // Close the mobile menu / open submenu on outside click and on Escape.
  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
        setOpenSubmenu(null);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setOpenSubmenu(null);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Close the mobile menu whenever the route changes (e.g. a nav link was followed).
  useEffect(() => {
    setMenuOpen(false);
    setOpenSubmenu(null);
  }, [pathname]);

  // Measure the nav bar's natural height so the sticky spacer never causes layout jump.
  useEffect(() => {
    if (!navInnerRef.current) return;
    const el = navInnerRef.current;
    const update = () => setNavHeight(el.offsetHeight);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const query = searchValue.trim();
    router.push(query ? `/blog?search=${encodeURIComponent(query)}` : "/blog");
  }

  return (
    <div ref={navRef} className="navbar-area relative left-0 right-0 top-0 z-[98] w-full transition-all duration-400">
      {/* topbar */}
      <div className="bg-topbar py-[18px]">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center -mx-[15px]">
            <div className="w-full px-[15px] md:w-7/12 lg:w-1/2">
              <div className="text-center md:text-left">
                <ul className="m-0 inline-block list-none p-0">
                  {topbarLinks.map((link) => (
                    <li key={link.label} className="mx-2 inline-block first:ml-0 last:mr-0">
                      <Link href={link.href} className="text-sm text-white/80 transition-colors hover:text-main">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-2 w-full px-[15px] md:mt-0 md:w-5/12 lg:w-1/2">
              <div className="flex items-center justify-center md:justify-end">
                <div className="mr-[17px] hidden border-r border-[#495d7a] pr-5 text-sm text-white/80 lg:inline-block">
                  <Icon name="fa-calendar" className="mr-[6px]" />
                  {today}
                </div>
                <ul className="m-0 list-none p-0">
                  {socialLinks.map((s) => (
                    <li key={s.label} className="mx-[6px] inline-block">
                      <Link
                        href={s.href}
                        aria-label={s.label}
                        className={cn(
                          "inline-block h-8 w-8 rounded-full text-center leading-[33px] text-white transition-transform hover:scale-110",
                          {
                            facebook: "bg-[#3b5998]",
                            twitter: "bg-[#55acee]",
                            youtube: "bg-[#d42428]",
                            instagram: "bg-[#6c27b3]",
                            google: "bg-[#dc4e41]",
                          }[s.brand]
                        )}
                      >
                        <Icon name={s.icon} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* adbar */}
      <div className="hidden bg-dark py-[25px] lg:block">
        <div className="container">
          <div className="flex flex-wrap items-center -mx-[15px]">
            <div className="w-1/2 self-center px-[15px] lg:w-5/12 xl:w-1/2">
              <div className="text-center md:text-left">
                <Link className="inline-block" href="/">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/img/logo.png" alt="NextPage" className="w-24 md:w-32 h-auto" />
                </Link>
              </div>
            </div>
            <div className="w-1/2 px-[15px] text-center lg:w-7/12 lg:text-right xl:w-1/2">
              <Link href="#">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {/* <img src="/img/add/1.png" alt="advertisement" /> */}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* sticky spacer: reserves the navbar's height in flow once it's pinned */}
      {isSticky && <div style={{ height: navHeight }} aria-hidden />}

      {/* navbar */}
      <nav
        ref={navInnerRef}
        className={cn(
          "bg-main transition-shadow duration-300",
          isSticky && "fixed left-0 right-0 top-0 z-[999] shadow-lg"
        )}
      >
        <div className="container flex flex-wrap items-center justify-between py-2 lg:py-0">
          <div className="flex items-center justify-between lg:hidden">
            <Link className="inline-block" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/logo.png" alt="NewsToday" className="h-9" />
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="main-nav-menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="menu toggle-btn relative ml-4 flex h-9 w-9 items-center justify-center"
            >
              <span
                className={cn(
                  "absolute h-[2px] w-6 bg-white transition-transform duration-300",
                  menuOpen ? "rotate-45" : "-translate-y-[7px]"
                )}
              />
              <span
                className={cn(
                  "absolute h-[2px] w-6 bg-white transition-opacity duration-300",
                  menuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "absolute h-[2px] w-6 bg-white transition-transform duration-300",
                  menuOpen ? "-rotate-45" : "translate-y-[7px]"
                )}
              />
            </button>
          </div>

          <button
            type="button"
            aria-label="Open search"
            onClick={openSearch}
            className="text-lg text-white transition-colors hover:text-heading lg:hidden"
          >
            <Icon name="fa-search" />
          </button>

          <div
            id="main-nav-menu"
            className={cn("w-full lg:flex lg:w-auto lg:items-center", menuOpen ? "block" : "hidden")}
          >
            <ul className="m-0 block list-none p-0 lg:flex lg:items-center">
              {mainNav.map((item, i) => {
                const active = isActive(pathname, item.href) || item.children?.some((c) => isActive(pathname, c.href));
                const submenuOpen = openSubmenu === i;

                return (
                  <li
                    key={item.label}
                    className={cn(
                      "group relative font-normal uppercase leading-[52px] text-white lg:inline-block lg:border-l lg:border-white/20 lg:first:border-0",
                      item.children && "lg:pr-[14px]",
                      "lg:ml-[17px] lg:pl-5 lg:first:ml-0 lg:first:pl-0"
                    )}
                  >
                    {item.children ? (
                      <button
                        type="button"
                        aria-haspopup="true"
                        aria-expanded={submenuOpen}
                        onClick={() => setOpenSubmenu(submenuOpen ? null : i)}
                        className={cn(
                          "flex w-full items-center justify-between py-2 text-[15px] text-white lg:inline-flex lg:py-0",
                          active && "text-yellow"
                        )}
                      >
                        {item.label}
                        <Icon
                          name="fa-angle-right"
                          className={cn(
                            "ml-2 text-xs transition-transform duration-300 lg:hidden",
                            submenuOpen && "rotate-90"
                          )}
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          "block py-2 text-[15px] text-white lg:inline lg:py-0",
                          active && "text-yellow"
                        )}
                      >
                        {item.label}
                      </Link>
                    )}

                    {item.children && (
                      <ul
                        className={cn(
                          "static left-0 top-[60px] z-[9] m-0 max-h-0 list-none overflow-hidden bg-white/5 p-0 text-left transition-all duration-300 lg:absolute lg:max-h-none lg:min-w-[210px] lg:translate-y-2 lg:bg-white lg:opacity-0 lg:shadow-submenu lg:invisible lg:transition-all lg:duration-300",
                          submenuOpen && "max-h-[600px] bg-white/10",
                          "lg:group-hover:visible lg:group-hover:translate-y-0 lg:group-hover:opacity-100",
                          "lg:group-focus-within:visible lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
                        )}
                      >
                        {item.children.map((child) => {
                          const childActive = isActive(pathname, child.href);
                          return (
                            <li
                              key={child.label}
                              className="border-b border-white/10 text-[14px] leading-[22px] last:border-0 lg:border-[#f5f5f5]"
                            >
                              <Link
                                href={child.href}
                                className={cn(
                                  "relative block whitespace-nowrap px-5 py-[10px] text-white transition-all duration-300 hover:bg-main hover:text-white lg:text-[#767575]",
                                  childActive && "font-medium text-yellow lg:bg-main lg:text-white"
                                )}
                              >
                                {child.label}
                                {child.badge && (
                                  <span className="ml-2 inline-block bg-[#ed1c24] px-[5px] py-[3px] text-[10px] text-white">
                                    {child.badge}
                                  </span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
              <AuthNavMobile />
            </ul>
          </div>

          <div className="hidden items-center lg:flex">
            <form className="relative flex" onSubmit={submitSearch} role="search">
              <label htmlFor="nav-search" className="sr-only">
                Search
              </label>
              <input
                id="nav-search"
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search For"
                className="h-10 rounded-l-[3px] border-0 px-4 text-sm outline-none"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="rounded-r-[3px] bg-search-bg px-4 text-white transition-opacity hover:opacity-90"
              >
                <Icon name="fa-search" />
              </button>
            </form>
            {/* Auth buttons — desktop */}
            <AuthNavButtons />
          </div>
        </div>
      </nav>
    </div>
  );
}
