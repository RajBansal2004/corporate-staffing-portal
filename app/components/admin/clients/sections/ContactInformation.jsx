"use client";

import { useFormContext } from "react-hook-form";

export default function ContactInformation() {

  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (

    <div className="mb-8 rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}

      <div className="border-b border-slate-200 px-6 py-5">

        <h2 className="text-lg font-semibold text-slate-800">

          Contact Information

        </h2>

        <p className="mt-1 text-sm text-slate-500">

          Primary communication details of the client.

        </p>

      </div>

      {/* Body */}

      <div className="grid gap-6 p-6 md:grid-cols-2">

        {/* Email */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Email Address

            <span className="text-red-500">*</span>

          </label>

          <input
            type="email"
            {...register("email")}
            placeholder="company@example.com"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0D3B8E]"
          />

          {errors.email && (

            <p className="mt-1 text-xs text-red-500">

              {errors.email.message}

            </p>

          )}

        </div>

        {/* Phone */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Mobile Number

            <span className="text-red-500">*</span>

          </label>

          <input
            type="tel"
            {...register("phone")}
            placeholder="+91 9876543210"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0D3B8E]"
          />

          {errors.phone && (

            <p className="mt-1 text-xs text-red-500">

              {errors.phone.message}

            </p>

          )}

        </div>

        {/* Alternate Phone */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Alternate Mobile

          </label>

          <input
            type="tel"
            {...register("alternatePhone")}
            placeholder="+91 9876543210"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0D3B8E]"
          />

        </div>

      </div>

    </div>

  );

}