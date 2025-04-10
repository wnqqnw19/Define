import Image from "next/image";
import UnsplashTopImg from "@/assets/images/unsplash-image-top.jpg";
import UnsplashBottomImg from "@/assets/images/unsplash-image-bottom.jpg";

const checklistItems = [
  "Customizable rights (composition, performance, image, trademark, etc.)",
  "Legally enforceable metadata",
  "Smart royalties and licensing logic",
  "KYC / AML compliance baked in",
];

const DefinedAssets = () => {
  return (
    <section className="h-full pb-5 sm:pb-10 sm:pt-10">
      <div className="container my-14 flex h-full flex-col gap-5 md:flex-row">
        <div className="flex flex-col justify-center gap-6">
          <div className="flex flex-col gap-3 text-center text-3xl font-bold sm:text-start sm:text-[37px]">
            <p className="text-black">Every asset you </p>
            <p className="text-[#3f48cc]">define gets:</p>
          </div>
          <div className="space-y-3 rounded-lg bg-gray-50">
            {checklistItems.map((item, index) => (
              <div key={index} className="flex items-center justify-start">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  className="mr-4 h-5 w-5 flex-shrink-0 text-[#5bd165]"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <p className="text-[17px] font-normal text-gray-900 sm:text-[19px]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full sm:w-[650px] sm:h-[450px]">
          <Image
            src={UnsplashBottomImg}
            alt="Unsplash Bottom Image"
            className="h-full w-full rounded-md sm:absolute sm:left-0 sm:top-0 sm:h-[415px] sm:w-[460px] sm:rounded-[32px]"
          />
          <Image
            src={UnsplashTopImg}
            alt="Unsplash Top Image"
            className="absolute right-[60px] top-[100px] hidden h-[380px] w-[410px] rounded-[32px] sm:block"
          />
        </div>
      </div>
    </section>
  );
};

export default DefinedAssets;
