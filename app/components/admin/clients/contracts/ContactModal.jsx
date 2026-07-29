"use client";

import { X } from "lucide-react";
import ContactForm from "./ContactForm";

export default function ContactModal({
  open,
  onClose,
  onSubmit,
  loading,
  defaultValues,
  title = "Add Contact",
}) {
  if (!open) return null;

  return (
    <>
      {/* Overlay */}

      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Modal */}

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

        <div
          className="
            relative
            w-full
            max-w-3xl
            max-h-[90vh]
            overflow-hidden
            rounded-2xl
            bg-white
            shadow-2xl
            animate-in
            fade-in
            zoom-in-95
            duration-200
          "
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}

          <div className="flex items-center justify-between border-b px-6 py-5">

            <div>

              <h2 className="text-xl font-bold text-slate-800">
                {title}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Manage client contact information
              </p>

            </div>

            <button
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-slate-100"
            >
              <X size={20} />
            </button>

          </div>

          {/* Body */}

          <div className="max-h-[calc(90vh-80px)] overflow-y-auto p-6">

            <ContactForm
              defaultValues={defaultValues}
              onSubmit={onSubmit}
              loading={loading}
            />

          </div>

        </div>

      </div>
    </>
  );
}