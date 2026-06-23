import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { Preloader } from "@/components/layout/Preloader";
import { SearchPopup } from "@/components/layout/SearchPopup";
import { VideoModal } from "@/components/ui/VideoModal";
import { SearchPopupProvider } from "@/hooks/useSearchPopup";
import { VideoModalProvider } from "@/hooks/useVideoModal";
import { AuthProvider } from "@/hooks/useAuth";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-rubik",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NewsToday - World's Leading News Portal",
  description: "NewsToday - World's Leading News Portal",
  icons: { icon: "/img/favicon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={rubik.variable}>
      <body className="font-sans text-base leading-base text-paragraph">
        <AuthProvider>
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
        </AuthProvider>
      </body>
    </html>
  );
}
