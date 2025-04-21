"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import CheckMarkIcon from "@/assets/svg/check-mark.svg";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";

const initialKycCardData = [
  {
    title: "KYC/AML",
    features: [
      { icon: CheckMarkIcon, alt: "Check Mark Icon", text: "Secure" },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "Unlimited buying/selling",
      },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "No personal information stored on Inception",
      },
    ],
    isSelected: true,
  },
  {
    title: "KYC",
    features: [
      { icon: CheckMarkIcon, alt: "Check Mark Icon", text: "Secure" },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "Buy/Sell up to $10,000 per item",
      },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "No personal information stored on Inception",
      },
    ],
    isSelected: false,
  },
  {
    title: "Basic Sign-Up",
    features: [
      { icon: CheckMarkIcon, alt: "Check Mark Icon", text: "Secure" },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "Buy/Sell up to $1,000 per item",
      },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "Personal information stored on Inception",
      },
    ],
    isSelected: false,
  },
];

const VerificationOptions = () => {
  const router = useRouter();
  const [kycCardData, setKycCardData] = useState(initialKycCardData);
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(
    null,
  );

  const handleClickNextBtn = () => {
    switch (selectedCardIndex) {
      case 0:
        router.push(`/auth/kyc-aml`);
        break;
      case 1:
        router.push(`/auth/kyc`);
        break;
      case 2:
        router.push(`/auth/user-setup`);
        break;
    }
  };

  const handleClickSignUpType = (index: number) => {
    const updatedKycCardData = initialKycCardData.map((card, idx) => ({
      ...card,
      isSelected: idx === index,
    }));

    setKycCardData(updatedKycCardData);
    setSelectedCardIndex(index);
  };

  return (
    <>
      <div className="container relative z-30 mx-auto pb-10 pt-9 sm:mt-[100px] sm:pt-11">
        <div className="mx-auto flex max-w-[1140px] flex-col gap-16 px-4 lg:px-0">
          <div className="border-gray flex h-fit w-full flex-col gap-[10px] rounded-2xl border px-6 py-10 shadow-[2px_2px_4px_rgba(0,0,0,0.25)]">
            <div className="prose flex max-w-none flex-col gap-2 text-[18px] text-gray-800">
              <p className="text-xl font-bold">To Our Define Users:</p>
              <p>
                To protect creators, enforce royalties, and ensure ownership is
                properly assigned, Define requires identity verification for
                certain uploads and licensing transactions. While you can
                explore and define assets freely, uploading intellectual
                property for licensing or royalty enforcement requires
                verification. This helps us:
              </p>
              <ul className="list-disc pl-5">
                <li>Tie each work to its rightful creator</li>
                <li>Prevent fraudulent or misattributed uploads</li>
                <li>
                  Enforce licensing rules and payouts via{" "}
                  <span className="text-blue-600 underline">
                    Define Enforce
                  </span>
                </li>
                <li>
                  Comply with U.S. and international digital asset regulations
                </li>
              </ul>
              <p>
                Our trusted identity partner securely handles the verification
                process. Your information is never made public and is only
                accessed if required for{" "}
                <strong>
                  compliance or intellectual property enforcement.
                </strong>
              </p>
              <p>
                We take your work seriously—verifying identity ensures the world
                does too.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8">
            <div className="flex flex-col gap-16">
              <p className="text-center text-xl font-medium leading-[30px] sm:text-[32px] sm:font-bold sm:leading-[42px]">
                Select Sign-Up Type
              </p>
              <div className="flex gap-6">
                {kycCardData.map((card, index) => (
                  <div
                    key={index}
                    className={`cursor-pointer rounded-2xl p-px ${
                      card.isSelected
                        ? "box-select-gradient-border"
                        : "box-gradient-border"
                    } flex items-center justify-center bg-gradient-to-r from-[#FEE40332] to-[#F2642332] shadow-md`}
                    onClick={() => handleClickSignUpType(index)}
                  >
                    <div className="relative flex h-[250px] w-[364px] flex-col gap-6 rounded-2xl bg-white p-6 text-start">
                      <p className="text-xl font-bold leading-[30px] sm:text-2xl sm:leading-[38px] md:text-2xl">
                        {card.title}
                      </p>
                      <div className="flex flex-col gap-3">
                        {card.features.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-[10px]"
                          >
                            <Image
                              src={feature.icon}
                              alt={feature.alt}
                              width={24}
                              height={24}
                              className="min-w-6"
                            />
                            <p className="text-normal-18 max-w-[227px]">
                              {feature.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex w-full justify-end md:pr-[174px] xl:pr-0">
              <Button
                variant="contained"
                endIcon={<SendIcon />}
                onClick={handleClickNextBtn}
                className="h-[45px] w-[130px]"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VerificationOptions;
