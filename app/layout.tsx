import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { SiteShell }   from "@/components/layout/SiteShell";

const rubik = Rubik({
  subsets:  ["latin"],
  weight:   ["400", "500", "600", "700", "800"],
  variable: "--font-rubik",
  display:  "swap",
});

export const metadata: Metadata = {
  title:       "NewsToday - World's Leading News Portal",
  description: "NewsToday - World's Leading News Portal",
  icons:       { icon: "/img/favicon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={rubik.variable}>
      <body className="font-sans text-base leading-base text-paragraph">
        <AuthProvider>
          <SiteShell>{children}</SiteShell>
        </AuthProvider>
      </body>
    </html>
  );
}

