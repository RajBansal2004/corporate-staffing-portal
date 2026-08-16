"use client";

import { useEffect, useState } from "react";
import { X, RefreshCw } from "lucide-react";

const initialState = {
  expiryDate: "",
  agreement: null,
  remarks: "",
};

export default function AgreementRenewModal({
  open,
  agreement,
  loading,
  onClose,
  onSubmit,
}) {

  const [form, setForm] = useState(initialState);

  useEffect(() => {

    if (agreement) {

      setForm({
        expiryDate:
          agreement.expiryDate
            ? agreement.expiryDate.slice(0, 10)
            : "",

        agreement: null,

        remarks: "",
      });

    }

  }, [agreement]);

  if (!open) return null;

  function handleChange(e) {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

  }

  function handleFile(e) {

    setForm((prev) => ({
      ...prev,
      agreement: e.target.files[0],
    }));

  }

  function submit(e) {

    e.preventDefault();

    onSubmit(form);

  }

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
          className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        >

          {/* Header */}

          <div className="flex items-center justify-between border-b px-6 py-5">

            <div>

              <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800">

                <RefreshCw size={22} />

                Renew Agreement

              </h2>

              <p className="mt-1 text-sm text-slate-500">

                Extend agreement validity and upload the renewed agreement document.

              </p>

            </div>

            <button
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-slate-100"
            >

              <X size={20} />

            </button>

          </div>

          {/* Form */}

          <form
            onSubmit={submit}
            className="space-y-6 p-6"
          >

            {/* Agreement */}

            <div>

              <label className="mb-2 block text-sm font-medium">

                Agreement Number

              </label>

              <input
                disabled
                value={agreement?.agreementNumber || ""}
                className="w-full rounded-xl border bg-slate-100 px-4 py-3"
              />

            </div>

            {/* Expiry */}

            <div>

              <label className="mb-2 block text-sm font-medium">

                New Expiry Date *

              </label>

              <input
                required
                type="date"
                name="expiryDate"
                value={form.expiryDate}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-[#0D3B8E]"
              />

            </div>

            {/* Upload */}

            <div>

              <label className="mb-2 block text-sm font-medium">

                Upload Renewed Agreement

              </label>

              <input
                type="file"
                accept=".pdf"
                onChange={handleFile}
                className="
                  block
                  w-full
                  rounded-xl
                  border
                  px-4
                  py-3
                  text-sm
                  file:mr-4
                  file:rounded-lg
                  file:border-0
                  file:bg-[#0D3B8E]
                  file:px-4
                  file:py-2
                  file:text-white
                "
              />

            </div>

            {/* Remarks */}

            <div>

              <label className="mb-2 block text-sm font-medium">

                Renewal Remarks

              </label>

              <textarea
                rows={4}
                name="remarks"
                value={form.remarks}
                onChange={handleChange}
                placeholder="Renewal remarks..."
                className="w-full resize-none rounded-xl border px-4 py-3 outline-none focus:border-[#0D3B8E]"
              />

            </div>

            {/* Footer */}

            <div className="flex justify-end gap-3 border-t pt-6">

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border px-6 py-3 font-medium hover:bg-slate-50"
              >

                Cancel

              </button>

              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-[#0D3B8E] px-6 py-3 font-semibold text-white hover:bg-[#082F74] disabled:opacity-60"
              >

                {loading ? "Renewing..." : "Renew Agreement"}

              </button>

            </div>

          </form>

        </div>

      </div>
    </>
  );

}