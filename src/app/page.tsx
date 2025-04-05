import { Metadata } from "next";
import Hero from "@/components/Hero";
import Contact from "@/components/Contact";
import WhoItsfor from "@/components/WhoItsFor/page";
import ScrollUp from "@/components/Common/ScrollUp";
import AboutSection from "@/components/About/AboutSection";
import DefinedAssets from "@/components/DefinedAssets/page";

export const metadata: Metadata = {
  title: "Free Next.js Template for Startup and SaaS",
  description: "This is Home for Startup Nextjs Template",
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <AboutSection />
      <DefinedAssets />
      <WhoItsfor />
      <Contact />
    </>
  );
}
