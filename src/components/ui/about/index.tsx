import Image from "next/image";
import Link from "next/link";

import AboutSectionImg from "@/assets/images/left-img.jpg";
const AboutSection = () => {
  
  return (
    <section className="bg-gradient-to-tr from-[#e3f4fa] to-[#f1eaf7] pb-11 pt-11 md:py-20 lg:pb-20 lg:pt-16">
      <div className="container flex flex-col gap-1">
        <div className="flex w-full justify-center text-center">
          <p className="max-w-[300px] pb-7 text-[26px] text-black font-bold sm:max-w-none sm:pb-10 sm:text-[38px]">
            Digital IP, with Rights Built In
          </p>
        </div>
        <div className="flex flex-col justify-end md:flex-row ">
          <Image
            src={AboutSectionImg}
            alt="about image"
            className="h-full w-full object-contain drop-shadow-three dark:hidden dark:drop-shadow-none sm:object-cover md:h-[605px] md:w-1/2"
          />

          <div className="flex w-full justify-end bg-white px-4 md:-ml-[100px] md:w-[calc(50%+100px)]">
            <div className="max-w-[580px] py-12 text-gray-800 sm:px-4">
              <h2 className="mb-4 text-xl font-semibold md:text-2xl">
                Define is building the infrastructure for programmable,
                enforceable IP.
              </h2>

              <ul className="mb-8 list-disc space-y-4 pl-4 sm:pl-10">
                <li className="ttext-[17px] font-normal leading-relaxed sm:text-[19px] sm:font-medium">
                  <span className="font-bold">Define</span> – Our backend engine
                  that wraps each asset with metadata, contracts, and embedded
                  royalty logic
                </li>
                <li className="ttext-[17px] font-normal leading-relaxed sm:text-[19px] sm:font-medium">
                  <span className="font-bold">Inception</span> – Our
                  creator-facing platform for defining, selling, and licensing
                  work in real-time
                </li>
              </ul>

              <h3 className="mb-4 text-xl font-semibold md:text-2xl">
                Define powers enforceable IP with:
              </h3>

              <ul className="mb-10 list-disc space-y-4 pl-4 sm:pl-10">
                <li className="ttext-[17px] font-normal leading-relaxed sm:text-[19px] sm:font-medium">
                  <span className="font-bold">Define Enforce</span> – Our core
                  smart contract layer that guarantees royalties, licensing
                  rules, and payment enforcement for every asset minted on
                  Define
                  <a
                    href="#"
                    className="pl-2 text-blue-600 underline hover:text-blue-800"
                  >
                    Learn More about Define Enforce
                  </a>
                </li>
                <li className="text-[17px] font-normal leading-relaxed sm:text-[19px] sm:font-medium">
                  <span className="font-bold">ScalpProof</span> – A resale
                  enforcement tool built on Define Enforce, used for event
                  tickets, experiences, and secondary media markets
                </li>
              </ul>

              <div className="text-center">
                <Link href="/contact">
                  <div className="inline-block rounded bg-indigo-700 px-6 py-3 font-bold text-white shadow-md transition hover:bg-indigo-800">
                    CONTACT US
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
