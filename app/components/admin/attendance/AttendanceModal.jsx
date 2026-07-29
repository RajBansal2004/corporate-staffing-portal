"use client";

import { X } from "lucide-react";
import AttendanceForm from "./AttendanceForm";

export default function AttendanceModal({
  open,
  onClose,
  onSubmit,
  loading,
  employees,
  deployments,
  defaultValues,
  title = "Mark Attendance",
}) {

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="bg-white rounded-xl w-full max-w-4xl">

        <div className="flex items-center justify-between p-5 border-b">

          <h2 className="font-semibold text-lg">
            {title}
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <div className="p-6">

          <AttendanceForm
            loading={loading}
            employees={employees}
            deployments={deployments}
            defaultValues={defaultValues}
            onSubmit={onSubmit}
          />

        </div>

      </div>

    </div>
  );
}