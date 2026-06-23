"use client";

/**
 * components/layout/SiteShell.tsx
 * Wraps Header, Footer and site-specific providers.
 * On /admin routes, none of these are rendered — the admin panel has its own layout.
 */

import { usePathname } from "next/navigation";
import { Header }      from "@/components/layout/Header";
import { Footer }      from "@/components/layout/Footer";
import { BackToTop }   from "@/components/layout/BackToTop";
import { Preloader }   from "@/components/layout/Preloader";
import { SearchPopup } from "@/components/layout/SearchPopup";
import { VideoModal }  from "@/components/ui/VideoModal";
import { SearchPopupProvider } from "@/hooks/useSearchPopup";
import { VideoModalProvider }  from "@/hooks/useVideoModal";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin  = pathname.startsWith("/admin");

  if (isAdmin) {
    // Admin pages manage their own layout — no site chrome
    return <>{children}</>;
  }

  return (
    <SearchPopupProvider>
      <VideoModalProvider>
        <Preloader />
        <SearchPopup />
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
        <VideoModal />
      </VideoModalProvider>
    </SearchPopupProvider>
  );
}
