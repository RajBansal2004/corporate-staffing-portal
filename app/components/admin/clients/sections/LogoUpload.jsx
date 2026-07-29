"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import {
  UploadCloud,
  Trash2,
  ImagePlus,
} from "lucide-react";

export default function LogoUpload({

  logo,

  setLogo,

  existingLogo = null,

}) {

  const inputRef = useRef(null);

  const [preview, setPreview] = useState("");

  useEffect(() => {

    if (logo instanceof File) {

      const url = URL.createObjectURL(logo);

      setPreview(url);

      return () => URL.revokeObjectURL(url);

    }

    if (existingLogo) {

      setPreview(existingLogo);

    }

  }, [logo, existingLogo]);

  function chooseFile() {

    inputRef.current?.click();

  }

  function handleChange(e) {

    const file = e.target.files?.[0];

    if (!file) return;

    setLogo(file);

  }

  function removeLogo() {

    setLogo(null);

    setPreview("");

    if (inputRef.current) {

      inputRef.current.value = "";

    }

  }

  return (

    <div className="mb-8 rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}

      <div className="border-b border-slate-200 px-6 py-5">

        <h2 className="text-lg font-semibold text-slate-800">

          Company Logo

        </h2>

        <p className="mt-1 text-sm text-slate-500">

          Upload company logo.

        </p>

      </div>

      {/* Body */}

      <div className="p-8">

        <input

          ref={inputRef}

          type="file"

          accept="image/*"

          hidden

          onChange={handleChange}

        />

        {!preview ? (

          <div

            onClick={chooseFile}

            className="
            cursor-pointer

            rounded-2xl

            border-2

            border-dashed

            border-slate-300

            p-12

            transition

            hover:border-[#0D3B8E]

            hover:bg-blue-50/40
            "

          >

            <div className="flex flex-col items-center">

              <div
                className="
                mb-5

                flex

                h-16

                w-16

                items-center

                justify-center

                rounded-full

                bg-blue-100
                "
              >

                <UploadCloud

                  size={30}

                  className="text-[#0D3B8E]"

                />

              </div>

              <h3 className="font-semibold text-slate-700">

                Upload Company Logo

              </h3>

              <p className="mt-2 text-sm text-slate-500">

                PNG / JPG / JPEG

              </p>

              <button

                type="button"

                className="
                mt-6

                rounded-xl

                bg-[#0D3B8E]

                px-5

                py-3

                font-medium

                text-white
                "

              >

                <span className="flex items-center gap-2">

                  <ImagePlus size={18} />

                  Choose Logo

                </span>

              </button>

            </div>

          </div>

        ) : (

          <div className="flex flex-col items-center">

            <div
              className="
              relative

              h-44

              w-44

              overflow-hidden

              rounded-2xl

              border

              bg-white

              shadow
              "
            >

              <Image

                src={preview}

                alt="Logo"

                fill

                className="object-contain"

              />

            </div>

            <div className="mt-6 flex gap-4">

              <button

                type="button"

                onClick={chooseFile}

                className="
                rounded-xl

                bg-[#0D3B8E]

                px-5

                py-3

                text-white

                transition

                hover:bg-[#1147a8]
                "

              >

                Change Logo

              </button>

              <button

                type="button"

                onClick={removeLogo}

                className="
                rounded-xl

                bg-red-100

                px-5

                py-3

                text-red-600

                transition

                hover:bg-red-200
                "

              >

                <span className="flex items-center gap-2">

                  <Trash2 size={18} />

                  Remove

                </span>

              </button>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}