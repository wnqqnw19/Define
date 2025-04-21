"use client";

import { Checkbox, Link, Box } from "@mui/material";
import React, { useState } from "react";

interface CopyrightSectionProps {
  checked: boolean;
  title: string;
  legalTemplate: string;
  contractUploadText: string;
}

export const CopyrightSection: React.FC<CopyrightSectionProps> = ({
  title,
  legalTemplate,
  contractUploadText,
}) => {
  const [checked, setChecked] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };
  return (
    <Box className="mb-1 space-y-2 max-w-[760px]">
      <div className="flex items-center gap-2 text-lg font-medium">
        <Checkbox checked={checked} onChange={handleChange} /> {title}
      </div>

      <div className="flex flex-col gap-2 pl-3">
        <div className="space-x-1 text-blue-600">
          <span>Full Copyright,</span>
          <Link href="#">Exclusive License,</Link>
          <span>Transferrable,</span>
          <Link href="#">Perpetual,</Link>
          <Link href="#">License Back,</Link>
          <span>%Resale Royalty,</span>
          <span>%Royalty on Derivative Use,</span>
          <Link href="#">DefineEnforce</Link>
        </div>

        <div className="text-blue-600">Owner Wallet #s/%</div>

        <div className="text-blue-600">
          Legal Template <Link href="#">{legalTemplate}</Link>
        </div>

        <div className="text-blue-600">
          <Link href="#">{contractUploadText}</Link>
        </div>
      </div>
    </Box>
  );
};
