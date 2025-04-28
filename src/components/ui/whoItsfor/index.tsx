import Image from "next/image";
import ShutterstockScaledImg from "@/assets/images/shutterstock-scaled.jpg";

const WhoItsfor = () => {
  return (
    <section className="h-full px-3 pb-10 sm:h-[560px] sm:pt-20">
      <div className="container my-14 flex h-full flex-col justify-between gap-5 md:flex-row">
        <div className="flex flex-col text-black">
          <div className="text-3xl font-bold sm:text-[37px]">
            <span className="text-[#3f48cc]">Who</span> It&apos;s for
          </div>
          <p className="max-w-[550px] py-6 text-xl font-medium sm:py-8 sm:text-[25px]">
            Define helps you make more from the IP you already own.
          </p>
          <div className="max-w-[600px] pl-4">
            <ul className="list-disc space-y-2 text-[17px] font-medium sm:text-[19px]">
              <li>
                <span className="font-bold">Independent Labels</span>– Monetize
                your back catalog. Automate licensing. Enforce royalties.
              </li>
              <li>
                <span className="font-bold"> Photographers & Filmmakers </span>–
                License your archive. Protect your work. Get paid on resale.
              </li>
              <li>
                <span className="font-bold">Publishers & Rights Holders</span> –
                Turn books, music, and content into programmable IP packages
              </li>
              <li>
                <span className="font-bold">Creators</span> – Define your work
                as you make it. Own your rights. Earn forever.
              </li>
            </ul>
          </div>
        </div>

        <div className="relative w-full sm:w-[45%]">
          <Image
            src={ShutterstockScaledImg}
            alt="Unsplash Bottom Image"
            className="h-full w-full rounded-md sm:absolute sm:left-0 sm:top-0 sm:h-[440px] sm:w-[695px] sm:rounded-[32px]"
          />
        </div>
      </div>
    </section>
  );
};

export default WhoItsfor;
