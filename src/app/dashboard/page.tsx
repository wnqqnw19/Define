"use client";

import React, { useState } from "react";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import UploadModal from "@/components/modal/UploalModal";
import { useRouter } from "next/navigation";

const Main = () => {
  const [creatorName, setCreatorName] = useState("");
  const [openUploadAsset, setOpenUploadAsset] = useState(false);
  const router = useRouter();

  const handleUploadNewAsset = () => {
    router.push("/asset/upload");
  };
  return (
    <Container
      className="-my-[100px] flex w-full items-center justify-center"
      sx={{ mt: 4, height: "calc(100vh - 100px)" }}
    >
      <div className="space-y-8 text-center">
        <div className="flex flex-col space-y-6">
          <h1 className="text-4xl font-semibold">
            Welcome back, {creatorName}
          </h1>
          <p className="text-gray-600F text-lg font-medium">
            Ready to Define your IP?
          </p>
        </div>
        <div className="flex w-[250px] flex-col gap-3 sm:w-full sm:flex-row sm:gap-0 sm:space-x-4">
          <Button
            onClick={handleUploadNewAsset}
            variant="contained"
            className="text-base font-medium"
          >
            Upload New Asset
          </Button>
          <Button variant="outlined">View My Assets</Button>
        </div>
      </div>
      <UploadModal
        open={openUploadAsset}
        onClose={() => setOpenUploadAsset(false)}
      />
    </Container>
  );
};

export default Main;
