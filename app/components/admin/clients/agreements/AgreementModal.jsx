"use client";

import { X } from "lucide-react";
import AgreementForm from "./AgreementForm";

export default function AgreementModal({
  open,
  onClose,
  onSubmit,
  loading,
  defaultValues,
  title = "Create Agreement",
}) {

  if (!open) return null;

  return (
    <>
      {/* Overlay */}

      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Modal */}

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

        <div
          onClick={(e) => e.stopPropagation()}
          className="
            relative
            w-full
            max-w-5xl
            overflow-hidden
            rounded-2xl
            bg-white
            shadow-2xl
            animate-in
            fade-in
            zoom-in-95
            duration-200
          "
        >

          {/* Header */}

          <div className="flex items-center justify-between border-b px-6 py-5">

            <div>

              <h2 className="text-xl font-bold text-slate-800">
                {title}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Manage agreement information and upload legal documents.
              </p>

            </div>

            <button
              onClick={onClose}
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-lg
                hover:bg-slate-100
              "
            >
              <X size={20} />
            </button>

          </div>

          {/* Body */}

          <div className="max-h-[80vh] overflow-y-auto">

            <AgreementForm
              defaultValues={defaultValues}
              loading={loading}
              onSubmit={onSubmit}
            />

          </div>

        </div>

      </div>

    </>
  );

}