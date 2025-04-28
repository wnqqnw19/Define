import { Metadata } from "next";
import Hero from "@/components/ui/hero";
import Contact from "@/components/ui/contact";
import WhoItsfor from "@/components/ui/whoItsfor";
import ScrollUp from "@/components/Common/ScrollUp";
import AboutSection from "@/components/ui/about";
import DefinedAssets from "@/components/ui/definedAssets";

export const metadata: Metadata = {
  title: "Define",
  description: "Define is built in collaboration with IP attorneys, creators, and digital rights experts actively shaping the future of enforceable content ownership.",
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
