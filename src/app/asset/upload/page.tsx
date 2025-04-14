"use client";

import { Container } from "@mui/material";
import React from "react";
import { useState } from "react";

const assetTypes = [
  "Music",
  "Visual Art",
  "Writing",
  "Photography",
  "Invention / Idea",
  "Other",
];

const UploadAssetForm = () => {
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <Container className="md:py-20">
      <div
        className="flex w-1/2 items-start justify-center"
        style={{ height: "calc(100vh - 100px)" }}
      >
        <form
          onSubmit={handleSubmit}
          className="mx-auto w-full space-y-6 border border-gray-500 bg-white px-5 py-10 shadow-md rounded-lg"
        >
          <div className="flex flex-col space-y-6">
            <div className="flex flex-col gap-2">
              <label className="block font-medium">Asset Title</label>
              <input
                type="text"
                name="title"
                required
                className="mt-1 block w-full rounded border p-2"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="block font-medium">Upload File(s)</label>
              <input
                type="file"
                name="files"
                multiple
                accept="audio/*,image/*,text/*,.pdf,video/*,.zip"
                onChange={handleFileChange}
                className="mt-1 block w-full"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="block font-medium">Asset Type</label>
              <select
                name="type"
                required
                className="mt-1 block w-full rounded border p-2"
              >
                <option value="">Select a type</option>
                {assetTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="rounded bg-black px-4 py-2 text-white hover:bg-gray-800"
          >
            Submit
          </button>
        </form>
      </div>
      <div className="w-1/2"></div>
    </Container>
  );
};

export default UploadAssetForm;
