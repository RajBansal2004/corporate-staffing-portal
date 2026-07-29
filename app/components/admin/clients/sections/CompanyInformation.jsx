"use client";

import { useFormContext } from "react-hook-form";

export default function CompanyInformation() {

  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (

    <div className="mb-8 rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}

      <div className="border-b border-slate-200 px-6 py-5">

        <h2 className="text-lg font-semibold text-slate-800">

          Company Information

        </h2>

        <p className="mt-1 text-sm text-slate-500">

          Basic details about client company.

        </p>

      </div>

      {/* Body */}

      <div className="grid gap-6 p-6 md:grid-cols-2">

        {/* Company Name */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Company Name
            <span className="text-red-500">*</span>

          </label>

          <input
            {...register("companyName")}
            placeholder="ABC Security Pvt Ltd"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0D3B8E]"
          />

          {errors.companyName && (

            <p className="mt-1 text-xs text-red-500">

              {errors.companyName.message}

            </p>

          )}

        </div>

        {/* Company Type */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Company Type

          </label>

          <select
            {...register("companyType")}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0D3B8E]"
          >

            <option>Private Limited</option>

            <option>Public Limited</option>

            <option>Partnership</option>

            <option>Proprietorship</option>

            <option>Government</option>

            <option>NGO</option>

            <option>Other</option>

          </select>

        </div>

        {/* Industry */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Industry

          </label>

          <input
            {...register("industry")}
            placeholder="Security Services"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0D3B8E]"
          />

        </div>

        {/* Website */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Website

          </label>

          <input
            {...register("website")}
            placeholder="https://company.com"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0D3B8E]"
          />

        </div>

        {/* GST */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            GST Number

          </label>

          <input
            {...register("gstNumber")}
            placeholder="22AAAAA0000A1Z5"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 uppercase outline-none transition focus:border-[#0D3B8E]"
          />

        </div>

        {/* PAN */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            PAN Number

          </label>

          <input
            {...register("panNumber")}
            placeholder="ABCDE1234F"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 uppercase outline-none transition focus:border-[#0D3B8E]"
          />

        </div>

        {/* Status */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">

            Status

          </label>

          <select
            {...register("status")}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0D3B8E]"
          >

            <option value="Active">

              Active

            </option>

            <option value="Inactive">

              Inactive

            </option>

            <option value="Blocked">

              Blocked

            </option>

          </select>

        </div>

      </div>

    </div>

  );

}