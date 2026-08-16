"use client";

import { useEffect, useState } from "react";

const initialState = {
  agreementNumber: "",
  agreementDate: "",
  expiryDate: "",
  billingCycle: "Monthly",
  paymentTerms: "",
  agreement: null,
};

export default function AgreementForm({
  defaultValues,
  onSubmit,
  loading,
}) {

  const [form, setForm] = useState(initialState);

  useEffect(() => {

    if (defaultValues) {

      setForm({
        ...initialState,
        ...defaultValues,

        agreementDate:
          defaultValues?.agreementDate
            ? defaultValues.agreementDate.slice(0, 10)
            : "",

        expiryDate:
          defaultValues?.expiryDate
            ? defaultValues.expiryDate.slice(0, 10)
            : "",

        agreement: null,
      });

    } else {

      setForm(initialState);

    }

  }, [defaultValues]);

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

    <form
      onSubmit={submit}
      className="space-y-8 p-6"
    >

      {/* Basic */}

      <div>

        <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

          Agreement Information

        </h3>

        <div className="grid gap-5 md:grid-cols-2">

          {/* Agreement Number */}

          <div>

            <label className="mb-2 block text-sm font-medium">

              Agreement Number *

            </label>

            <input
              required
              name="agreementNumber"
              value={form.agreementNumber}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

          {/* Agreement Date */}

          <div>

            <label className="mb-2 block text-sm font-medium">

              Agreement Date *

            </label>

            <input
              required
              type="date"
              name="agreementDate"
              value={form.agreementDate}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

          {/* Expiry */}

          <div>

            <label className="mb-2 block text-sm font-medium">

              Expiry Date *

            </label>

            <input
              required
              type="date"
              name="expiryDate"
              value={form.expiryDate}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

        </div>

      </div>

      {/* Billing */}

      <div>

        <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

          Billing Information

        </h3>

        <div className="grid gap-5 md:grid-cols-2">

          {/* Billing */}

          <div>

            <label className="mb-2 block text-sm font-medium">

              Billing Cycle

            </label>

            <select
              name="billingCycle"
              value={form.billingCycle}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E]"
            >

              <option>
                Monthly
              </option>

              <option>
                Quarterly
              </option>

              <option>
                Half Yearly
              </option>

              <option>
                Yearly
              </option>

            </select>

          </div>

          {/* Payment */}

          <div>

            <label className="mb-2 block text-sm font-medium">

              Payment Terms

            </label>

            <input
              name="paymentTerms"
              value={form.paymentTerms}
              onChange={handleChange}
              placeholder="Ex : 30 Days"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>


        </div>

      </div>
            {/* Upload */}

      <div>

        <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

          Agreement Document

        </h3>

        <div className="grid gap-5 md:grid-cols-2">

          <div>

            <label className="mb-2 block text-sm font-medium">

              Upload Agreement (PDF)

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
                border-slate-300
                bg-white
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
                hover:file:bg-[#082F74]
              "
            />

            {

              defaultValues?.document?.url && (

                <a
                  href={defaultValues.document.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex text-sm font-medium text-blue-600 hover:underline"
                >

                  View Existing Agreement

                </a>

              )

            }

          </div>

        </div>

      </div>

      {/* Footer */}

      <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">

        <button

          type="button"

          onClick={() => setForm(initialState)}

          className="
            rounded-xl
            border
            border-slate-300
            px-6
            py-3
            font-medium
            text-slate-700
            transition
            hover:bg-slate-100
          "

        >

          Reset

        </button>

        <button

          type="submit"

          disabled={loading}

          className="
            rounded-xl
            bg-[#0D3B8E]
            px-8
            py-3
            font-semibold
            text-white
            transition
            hover:bg-[#082F74]
            disabled:cursor-not-allowed
            disabled:opacity-60
          "

        >

          {

            loading

              ? "Saving..."

              : defaultValues

              ? "Update Agreement"

              : "Create Agreement"

          }

        </button>

      </div>

    </form>

  );

}