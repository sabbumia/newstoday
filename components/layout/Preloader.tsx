"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (document.readyState === "complete") {
      setVisible(false);
      return;
    }
    const onLoad = () => setVisible(false);
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[999999999999] flex items-center justify-center bg-[rgba(16,41,80,0.95)] transition-opacity"
      id="preloader"
    >
      <div className="spinner relative mx-auto h-[60px] w-[60px] text-center">
        <span className="dot1 absolute top-0 inline-block h-[60%] w-[60%] rounded-full bg-main" />
        <span className="dot2 absolute bottom-0 top-auto inline-block h-[60%] w-[60%] rounded-full bg-main" />
      </div>
    </div>
  );
}
