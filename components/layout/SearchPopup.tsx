"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchPopup } from "@/hooks/useSearchPopup";
import { Icon } from "@/components/ui/Icon";

export function SearchPopup() {
  const { isOpen, close } = useSearchPopup();
  const router = useRouter();
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const query = value.trim();
    router.push(query ? `/blog?search=${encodeURIComponent(query)}` : "/blog");
    setValue("");
    close();
  }

  return (
    <>
      <div
        className={
          "fixed left-1/2 top-1/2 z-[999] min-w-[600px] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 " +
          (isOpen ? "visible opacity-100" : "invisible opacity-0")
        }
      >
        <form onSubmit={handleSubmit} className="relative flex" role="search">
          <div className="flex-1">
            <label htmlFor="popup-search" className="sr-only">
              Search
            </label>
            <input
              id="popup-search"
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Search....."
              className="h-[54px] w-full rounded-l-[6px] border-none px-[30px] text-lg leading-[54px] outline-none"
            />
          </div>
          <button
            type="submit"
            aria-label="Submit search"
            className="absolute right-0 top-0 z-[1] h-[54px] w-[60px] rounded-r-[5px] border-0 bg-main text-center text-white transition-opacity duration-400 hover:opacity-80"
          >
            <Icon name="fa-search" />
          </button>
        </form>
      </div>
      <div
        onClick={close}
        role="presentation"
        className={
          "body-overlay-cursor fixed inset-0 z-[991] bg-topbar transition-opacity duration-300 " +
          (isOpen ? "visible opacity-90" : "invisible opacity-0")
        }
      />
    </>
  );
}
