"use client";

import { X } from "lucide-react";

import BranchForm from "./BranchForm";

export default function BranchModal({

  open,

  onClose,

  onSubmit,

  loading,

  defaultValues,

  title = "Add Branch",

}) {

  if (!open) return null;

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="bg-white rounded-2xl w-full max-w-5xl">

        <div className="flex items-center justify-between p-5 border-b">

          <h2 className="text-xl font-semibold">

            {title}

          </h2>

          <button onClick={onClose}>

            <X />

          </button>

        </div>

        <div className="p-6">

          <BranchForm

            loading={loading}

            defaultValues={defaultValues}

            onSubmit={onSubmit}

          />

        </div>

      </div>

    </div>

  );

}