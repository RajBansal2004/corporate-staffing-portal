"use client";

import { useFormContext } from "react-hook-form";

export default function AddressInformation() {

  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (

    <div className="mb-8 rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}

      <div className="border-b border-slate-200 px-6 py-5">

        <h2 className="text-lg font-semibold text-slate-800">

          Address Information

        </h2>

        <p className="mt-1 text-sm text-slate-500">

          Company office address and location details.

        </p>

      </div>

      {/* Body */}

      <div className="grid gap-6 p-6 md:grid-cols-2">

        {/* Address */}

        <div className="md:col-span-2">

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Address

            <span className="text-red-500">*</span>

          </label>

          <textarea
            rows={4}
            {...register("address")}
            placeholder="Enter complete office address..."
            className="
            w-full
            rounded-xl
            border
            border-slate-300
            px-4
            py-3
            resize-none
            outline-none
            transition
            focus:border-[#0D3B8E]
          "
          />

          {errors.address && (

            <p className="mt-1 text-xs text-red-500">

              {errors.address.message}

            </p>

          )}

        </div>

        {/* City */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            City

            <span className="text-red-500">*</span>

          </label>

          <input
            {...register("city")}
            placeholder="Bhopal"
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
          "
          />

          {errors.city && (

            <p className="mt-1 text-xs text-red-500">

              {errors.city.message}

            </p>

          )}

        </div>

        {/* State */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            State

            <span className="text-red-500">*</span>

          </label>

          <input
            {...register("state")}
            placeholder="Madhya Pradesh"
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
          "
          />

          {errors.state && (

            <p className="mt-1 text-xs text-red-500">

              {errors.state.message}

            </p>

          )}

        </div>

        {/* Country */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Country

          </label>

          <input
            {...register("country")}
            placeholder="India"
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
          "
          />

        </div>

        {/* Pincode */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Pincode

          </label>

          <input
            {...register("pincode")}
            placeholder="462001"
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
          "
          />

        </div>

      </div>

    </div>

  );

}