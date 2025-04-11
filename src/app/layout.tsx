"use client";

import Footer from "@/components/ui/footer";
import Header from "@/components/ui/header";
import ScrollToTop from "@/components/scrollToTop";
import { Inter } from "next/font/google";
import { NextAuthProvider } from "@/context/AuthContext";
import "node_modules/react-modal-video/css/modal-video.css";
import "../styles/index.css";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head />

      <body className={`bg-[#FCFCFC] dark:bg-black ${inter.className}`}>
        <NextAuthProvider>
          <Providers>
            <Header />
            {children}
            <Footer />
            <ScrollToTop />
          </Providers>
        </NextAuthProvider>
      </body>
    </html>
  );
}

import { Providers } from "./providers";
