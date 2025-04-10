import Link from "next/link";
import Image from "next/image";
import DigitalAssetImg from "@/assets/images/digital-assets.jpg";
import CreativeIPImg from "@/assets/images/creative-IP-is-broken.jpg";

const Hero = () => {
  return (
    <>
      <section
        id="home"
        className="relative z-10 mt-[100px] overflow-hidden bg-black"
      >
        <Image
          src={DigitalAssetImg}
          alt="digital-asset"
          className="absolute left-0 top-0 h-full w-full object-cover opacity-70"
        />
        <div className="container relative z-10 pb-20 pt-28">
          <div className="mx-auto max-w-[880px] space-y-12 text-center">
            <h1 className="text-2xl font-bold leading-tight text-white dark:text-white sm:text-3xl sm:leading-tight md:text-4xl md:leading-tight">
              ENFORCEABLE DIGITAL IP FROM DAY ONE
            </h1>
            <p className="text-lg font-bold !leading-relaxed text-white dark:text-body-color-dark sm:text-xl md:text-2xl">
              We turn creative work—music, video, art, writing—into
              legally-enforceable digital assets ready to be licensed, sold, and
              monetized in real time.
            </p>
            <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Link
                href="#"
                className="w-[277px] rounded-sm bg-white py-4 text-base font-semibold text-black duration-300 ease-in-out hover:bg-white/70 sm:w-[320px] sm:py-5 sm:text-lg"
              >
                GET EARLY ACCESS
              </Link>
            </div>
            <p className="whitespace-pre-wrap text-sm font-light !leading-relaxed text-white dark:text-body-color-dark sm:text-base md:text-lg">
              Define is built in collaboration with IP attorneys, creators, and
              digital rights experts actively shaping the future of enforceable
              content ownership.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container flex flex-col items-center justify-center gap-6 md:flex-row md:justify-around">
          <div className="flex flex-col gap-2 text-black">
            <p className="mb-4 text-[26px] font-bold sm:mb-0 sm:text-[40px]">
              <span className="text-[#3f48cc]">Creative IP</span> is broken.
            </p>
            <p className="max-w-[535px] text-[17px] font-medium sm:text-xl">
              Artists get paid last. Labels hold the contracts. Platforms take
              the money. <br></br> Copyright law is outdated—and NFTs? Useless
              without enforceable rights. Define fixes this.
            </p>
          </div>
          <div className="max-w-[480px]">
            <Image
              src={CreativeIPImg}
              alt="creative IP Image"
              className="h-full w-full rounded-sm md:h-[418px]"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
