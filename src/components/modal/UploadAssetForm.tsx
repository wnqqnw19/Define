"use client";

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
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full space-y-6 bg-white sm:p-6"
    >
      <div>
        <label className="block font-medium">Asset Title</label>
        <input
          type="text"
          name="title"
          required
          className="mt-1 block w-full rounded border p-2"
        />
      </div>

      <div>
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

      <div>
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

      <button
        type="submit"
        className="rounded bg-black px-4 py-2 text-white hover:bg-gray-800"
      >
        Submit
      </button>
    </form>
  );
};

export default UploadAssetForm;
