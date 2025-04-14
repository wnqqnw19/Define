"use client";

import "./global.css";
import Footer from "@/components/ui/footer";
import Header from "@/components/ui/header";
import ScrollToTop from "@/components/scrollToTop";
import { Inter } from "next/font/google";
import { NextAuthProvider } from "@/context/AuthContext";
import "node_modules/react-modal-video/css/modal-video.css";
import "../styles/index.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { usePathname } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const showFooter = !pathname.includes("main");

  return (
    <html suppressHydrationWarning lang="en">
      <head />

      <body
        className={`mt-[70px] bg-[#FCFCFC] dark:bg-black ${inter.className}`}
      >
        <NextAuthProvider>
          <Providers>
            <AppRouterCacheProvider>
              <Header />
              {children}
              {showFooter && <Footer />}
              <ScrollToTop />
            </AppRouterCacheProvider>
          </Providers>
        </NextAuthProvider>
      </body>
    </html>
  );
}

import { Providers } from "./providers";
