"use client";

import { useEffect, useState } from "react";
import {
  X,
  CalendarDays,
  Video,
  MapPin,
  User,
} from "lucide-react";

const initialState = {
  interviewDate: "",
  interviewType: "Technical",
  interviewMode: "Online",
  interviewer: "",
  meetingLink: "",
  location: "",
};

export default function NextRoundModal({
  open,
  onClose,
  onSubmit,
  loading,
  interview,
}) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (open) {
      setForm(initialState);
    }
  }, [open]);

  if (!open) return null;

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <>
      {/* Overlay */}

      <div
        className="fixed inset-0 z-[9998] bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}

      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">

        <div
          className="
          w-full
          max-w-3xl
          overflow-hidden
          rounded-3xl
          bg-white
          shadow-2xl
          animate-in
          fade-in
          zoom-in-95
          duration-200
          max-h-[90vh]
          flex
          flex-col
          "
        >
          {/* Header */}

          <div className="flex items-center justify-between border-b px-8 py-6 bg-white">

            <div>

              <h2 className="text-2xl font-bold text-slate-800">
                Schedule Next Round
              </h2>

              <p className="mt-1 text-sm text-slate-500">

                Candidate :

                <span className="font-semibold text-[#0D3B8E] ml-1">

                  {interview?.candidate?.user?.name ||
                    interview?.candidate?.name ||
                    "-"}

                </span>

              </p>

            </div>

            <button
              onClick={onClose}
              className="rounded-xl p-2 hover:bg-slate-100"
            >
              <X size={22} />
            </button>

          </div>

          {/* Body */}

          <form
            onSubmit={handleSubmit}
            className="flex-1 overflow-y-auto p-8 space-y-6"
          >
            {/* Interview Date */}

            <div>

              <label className="mb-2 flex items-center gap-2 font-semibold">

                <CalendarDays size={18} />

                Interview Date

              </label>

              <input
                type="datetime-local"
                name="interviewDate"
                value={form.interviewDate}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-[#0D3B8E] outline-none"
              />

            </div>

            {/* Interview Type */}

            <div>

              <label className="mb-2 font-semibold block">

                Interview Type

              </label>

              <select
                name="interviewType"
                value={form.interviewType}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-[#0D3B8E] outline-none"
              >
                <option value="HR">HR</option>

                <option value="Technical">
                  Technical
                </option>

                <option value="Client">
                  Client
                </option>

                <option value="Final">
                  Final
                </option>
              </select>

            </div>

            {/* Interview Mode */}

            <div>

              <label className="mb-2 flex items-center gap-2 font-semibold">

                <Video size={18} />

                Interview Mode

              </label>

              <select
                name="interviewMode"
                value={form.interviewMode}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-[#0D3B8E] outline-none"
              >
                <option value="Online">
                  Online
                </option>

                <option value="Offline">
                  Offline
                </option>

                <option value="Telephonic">
                  Telephonic
                </option>

              </select>

            </div>

            {/* Interviewer */}

            <div>

              <label className="mb-2 flex items-center gap-2 font-semibold">

                <User size={18} />

                Interviewer

              </label>

              <input
                name="interviewer"
                value={form.interviewer}
                onChange={handleChange}
                placeholder="Employee ID"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-[#0D3B8E] outline-none"
              />

            </div>

            {form.interviewMode === "Online" ? (

              <div>

                <label className="mb-2 block font-semibold">

                  Meeting Link

                </label>

                <textarea
                  rows={3}
                  name="meetingLink"
                  value={form.meetingLink}
                  onChange={handleChange}
                  placeholder="Google Meet / Zoom / Teams Link"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-[#0D3B8E] outline-none resize-none"
                />

              </div>

            ) : (

              <div>

                <label className="mb-2 flex items-center gap-2 font-semibold">

                  <MapPin size={18} />

                  Interview Location

                </label>

                <textarea
                  rows={3}
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Office Address"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-[#0D3B8E] outline-none resize-none"
                />

              </div>

            )}
          </form>

          {/* Footer */}

          <div className="border-t bg-slate-50 px-8 py-5 flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-6 py-3 font-medium hover:bg-white"
            >
              Cancel
            </button>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="rounded-xl bg-[#0D3B8E] px-7 py-3 font-semibold text-white hover:bg-[#1149ab] disabled:opacity-50"
            >
              {loading
                ? "Scheduling..."
                : "Schedule Next Round"}
            </button>

          </div>
        </div>
      </div>
    </>
  );
}