"use client";

import { useState, useEffect } from "react";
import usePersona from "@/hooks/usePersona";

const prefill = {
  nameFirst: "ADAM",
  nameLast: "BRODIGAN",
  emailAddress: "janedoe@persona.com",
};

export default function KYCPage() {
  const { openClient, status } = usePersona({
    config: {
      prefill,
      templateId: "itmpl_2Ue1TPmw2bM4DGNXUAUtBmS8X94A",
      environment: "production",
      referenceId: "232323211",
    },
    onStart: () => console.log("onStart"),
    onExit: () => console.log("onExit"),
    onEvent: (eventName, metadata) => {
      console.log("onEvent", eventName, metadata);
    },
    onComplete: (inquiryId) => {
      console.log(`Sending finished inquiry ${inquiryId} to backend`);
    },
  });

  return (
    <div className="container -mt-[50px] flex h-[calc(100vh-100px)] items-center justify-center md:-mt-[100px]">
      <div>
        <h1 className="mb-4 text-center text-2xl font-bold">
          Verify Your Identity
        </h1>
        <button
          onClick={openClient}
          className="rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
        >
          Start KYC Verification
        </button>
      </div>
    </div>
  );
}
