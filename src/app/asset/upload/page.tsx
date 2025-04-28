"use client";

import { CopyrightSection } from "@/components/CopyrightSection";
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
  const [selectedType, setSelectedType] = useState("Music");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value) {
      setSelectedType(e.target.value);
    }
  };

  return (
    <div className="flex flex-col justify-between gap-3 px-20 md:py-20 lg:flex-row">
      {/* upload new asset */}
      <div
        className="flex w-1/2 items-start justify-center px-10"
        style={{ height: "calc(100vh - 100px)" }}
      >
        <form
          onSubmit={handleSubmit}
          className="mx-auto w-full space-y-6 rounded-lg border border-gray-500 bg-white px-5 py-10 shadow-md"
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
                defaultValue="Music"
                onChange={handleTypeChange}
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
      {/* select copyright */}
      <div className="flex h-full w-1/2 flex-col gap-2 px-2">
        {selectedType === "Music" && (
          <>
            <CopyrightSection
              checked={true}
              title="Composition (melody/lyrics)"
              legalTemplate="Define Musical Composition Copyright.pdf"
              contractUploadText="Upload contract [.pdf]"
            />
            <CopyrightSection
              checked={true}
              title="Sound Recording"
              legalTemplate="Define Musical Performance Copyright.pdf"
              contractUploadText="Upload contract [.pdf]"
            />
            <CopyrightSection
              checked={true}
              title="Cover Art"
              legalTemplate="Define Cover Art Copyright.pdf"
              contractUploadText="Upload contract [.pdf]"
            />
            <CopyrightSection
              checked={false}
              title="Sample/Remix Rights"
              legalTemplate=""
              contractUploadText=""
            />
          </>
        )}
        {selectedType === "Visual Art" && (
          <>
            <CopyrightSection
              checked={true}
              title="Original Artwork"
              legalTemplate="Define Musical Composition Copyright.pdf"
              contractUploadText="Upload contract [.pdf]"
            />
            <CopyrightSection
              checked={true}
              title="Model Release"
              legalTemplate="Define Musical Performance Copyright.pdf"
              contractUploadText="Upload contract [.pdf]"
            />
            <CopyrightSection
              checked={true}
              title="Commercial License for Use"
              legalTemplate="Define Cover Art Copyright.pdf"
              contractUploadText="Upload contract [.pdf]"
            />
          </>
        )}
        {selectedType === "Photography" && (
          <>
            <CopyrightSection
              checked={true}
              title="Original Photography"
              legalTemplate="Define Musical Composition Copyright.pdf"
              contractUploadText="Upload contract [.pdf]"
            />
            <CopyrightSection
              checked={true}
              title="Model Release"
              legalTemplate="Define Musical Performance Copyright.pdf"
              contractUploadText="Upload contract [.pdf]"
            />
            <CopyrightSection
              checked={true}
              title="Commercial License for Use"
              legalTemplate="Define Cover Art Copyright.pdf"
              contractUploadText="Upload contract [.pdf]"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default UploadAssetForm;
