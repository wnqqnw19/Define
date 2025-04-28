"use client";

import { useEffect } from "react";

interface PersonaVerificationProps {
  templateId: string;
  onComplete: (inquiryId: string) => void;
  onFail?: () => void;
}

const PersonaVerification = ({
  templateId,
  onComplete,
  onFail,
}: PersonaVerificationProps) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.withpersona.com/dist/persona-v5.1.2.js";
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      if ((window as any).Persona) {
        (window as any).Persona.create({
          templateId: templateId,
          environment: "production",
          onComplete: ({ inquiryId }: { inquiryId: string }) => {
            console.log("Inquiry completed:", inquiryId);
            onComplete?.(inquiryId);
          },
          onFail: () => {
            console.log("Inquiry Failed");
            onFail?.();
          },
        }).start();
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, [templateId, onComplete, onFail]);

  return null;
};

export default PersonaVerification;
