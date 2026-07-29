"use client";

import {
  UploadCloud,
  FileText,
  CheckCircle2,
} from "lucide-react";

const documents = [
  {
    title: "Aadhaar Card",
    field: "aadhaar",
    description: "PDF JPG PNG"
  },

  {
    title: "PAN Card",
    field: "pan",
    description: "PDF JPG PNG"
  },

  {
    title: "Resume",
    field: "resume",
    description: "PDF DOCX"
  },

  {
    title: "Educational Certificate",
    field: "certificate",
    description: "PDF"
  },

  {
    title: "Experience Letter",
    field: "experience",
    description: "PDF"
  },

  {
    title: "Offer Letter",
    field: "offerLetter",
    description: "PDF"
  },

  {
    title: "Other Documents",
    field: "other",
    description: "ZIP PDF"
  }

];

interface Props {
  files: any;
  setFiles: any;
}

export default function DocumentsUpload({
  files,
  setFiles
}: Props) {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      border
      border-[#E7EDF6]
      shadow-sm
      overflow-hidden
      "
    >
      {/* Header */}

      <div
        className="
        flex
        items-center
        gap-3
        px-8
        py-5
        border-b
        border-[#EEF2F7]
        bg-[#FBFCFE]
        "
      >
        <div
          className="
          w-11
          h-11
          rounded-2xl
          bg-[#EEF4FF]
          flex
          items-center
          justify-center
          "
        >
          <UploadCloud
            size={20}
            className="text-[#0D3B8E]"
          />
        </div>

        <div>

          <h2 className="text-[20px] font-semibold text-[#111827]">
            Documents Upload
          </h2>

          <p className="text-sm text-[#667085] mt-1">
            Upload employee documents for verification.
          </p>

        </div>

      </div>

      {/* Body */}

      <div className="p-8">

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

          {documents.map((doc) => (

            <div
              key={doc.title}
              className="
              group
              relative

              rounded-2xl

              border-2
              border-dashed
              border-[#DCE5F3]

              bg-[#FCFDFF]

              p-6

              hover:border-[#0D3B8E]
              hover:bg-[#F8FBFF]

              transition-all
              duration-300

              cursor-pointer
              "
            >
              {/* Icon */}

              <div
                className="
                w-14
                h-14

                rounded-2xl

                bg-[#EEF4FF]

                flex
                items-center
                justify-center

                group-hover:bg-[#0D3B8E]

                transition
                "
              >
                <FileText
                  size={24}
                  className="
                  text-[#0D3B8E]
                  group-hover:text-white
                  "
                />
              </div>

              {/* Title */}

              <h3
                className="
                mt-5

                font-semibold

                text-[#111827]
                "
              >
                {doc.title}
              </h3>

              <p
                className="
                mt-2

                text-sm

                text-[#667085]

                leading-6
                "
              >
                {doc.description}
              </p>

              {/* Upload */}

              <label
                className="
                mt-6

                flex

                items-center
                justify-center
                gap-2

                h-11

                rounded-xl

                bg-[#EEF4FF]

                text-[#0D3B8E]

                font-medium
                text-sm

                hover:bg-[#0D3B8E]
                hover:text-white

                transition

                cursor-pointer
                "
              >
                <UploadCloud size={18} />

                {
                  files[doc.field]
                    ? "Change File"
                    : "Upload File"
                }

                <input
                  type="file"
                  className="hidden"
                  id={doc.field}
                  onChange={(e) => {

                    const file = e.target.files?.[0];

                    if (!file) return;

                    setFiles((prev: any) => ({

                      ...prev,

                      [doc.field]: file

                    }));

                  }}
                />

              </label>

              {/* Status */}

              <div
                className={`mt-5 flex items-center gap-2 text-sm ${files[doc.field]
                  ? "text-green-600"
                  : "text-red-500"
                  }`}
              >
                <CheckCircle2 size={16} />

                {
                  files[doc.field]
                    ? files[doc.field].name
                    : "Not Uploaded"
                }
                {
                  doc.field === "employeeProfile" &&
                  files.employeeProfile && (
                    <img
                      src={URL.createObjectURL(files.employeeProfile)}
                      alt="Preview"
                      className="mt-4 h-24 w-24 rounded-xl object-cover border"
                    />
                  )
                }

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}