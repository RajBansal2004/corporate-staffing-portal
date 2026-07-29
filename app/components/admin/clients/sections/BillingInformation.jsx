"use client";

import { useFormContext } from "react-hook-form";

export default function BillingInformation() {

  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (

    <div className="mb-8 rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}

      <div className="border-b border-slate-200 px-6 py-5">

        <h2 className="text-lg font-semibold text-slate-800">

          Billing & Tax Information

        </h2>

        <p className="mt-1 text-sm text-slate-500">

          GST, PAN and official website details.

        </p>

      </div>

      {/* Body */}

      <div className="grid gap-6 p-6 md:grid-cols-2">

        {/* GST */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            GST Number

          </label>

          <input

            {...register("gstNumber")}

            placeholder="22ABCDE1234F1Z5"

            className="
            w-full
            rounded-xl
            border
            border-slate-300
            px-4
            py-3
            uppercase
            outline-none
            transition
            focus:border-[#0D3B8E]
            focus:ring-2
            focus:ring-[#0D3B8E]/10
            "

          />

          {errors.gstNumber && (

            <p className="mt-1 text-xs text-red-500">

              {errors.gstNumber.message}

            </p>

          )}

        </div>

        {/* PAN */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            PAN Number

          </label>

          <input

            {...register("panNumber")}

            placeholder="ABCDE1234F"

            className="
            w-full
            rounded-xl
            border
            border-slate-300
            px-4
            py-3
            uppercase
            outline-none
            transition
            focus:border-[#0D3B8E]
            focus:ring-2
            focus:ring-[#0D3B8E]/10
            "

          />

          {errors.panNumber && (

            <p className="mt-1 text-xs text-red-500">

              {errors.panNumber.message}

            </p>

          )}

        </div>

        {/* Website */}

        <div className="md:col-span-2">

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Company Website

          </label>

          <input

            {...register("website")}

            placeholder="https://company.com"

            className="
            w-full
            rounded-xl
            border
            border-slate-300
            px-4
            py-3
            outline-none
            transition
            focus:border-[#0D3B8E]
            focus:ring-2
            focus:ring-[#0D3B8E]/10
            "

          />

          {errors.website && (

            <p className="mt-1 text-xs text-red-500">

              {errors.website.message}

            </p>

          )}

        </div>

      </div>

    </div>

  );

}