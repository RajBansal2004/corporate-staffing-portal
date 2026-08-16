"use client";

import { useEffect, useState } from "react";

const initialState = {
  siteName: "",
  contactPerson: "",
  contactNumber: "",
  email: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  pincode: "",
  shiftPattern: "General",
  workingHours: {
    start: "",
    end: "",
  },
  contractStartDate: "",
  contractEndDate: "",
  remarks: "",
  status: "Active",
};

export default function SiteForm({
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
        workingHours: {
          start: defaultValues?.workingHours?.start || "",
          end: defaultValues?.workingHours?.end || "",
        },
        contractStartDate: defaultValues?.contractStartDate
          ? defaultValues.contractStartDate.slice(0, 10)
          : "",
        contractEndDate: defaultValues?.contractEndDate
          ? defaultValues.contractEndDate.slice(0, 10)
          : "",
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

  function handleWorkingHours(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      workingHours: {
        ...prev.workingHours,
        [name]: value,
      },
    }));
  }

  function submit(e) {
    e.preventDefault();

    onSubmit(form);
  }

  return (
    <form onSubmit={submit} className="space-y-8 p-6">

      {/* Basic Information */}

      <div>

        <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">
          Basic Information
        </h3>

        <div className="grid gap-5 md:grid-cols-2">

          {/* Site Name */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Site Name *
            </label>

            <input
              name="siteName"
              value={form.siteName}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

          {/* Contact Person */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Contact Person
            </label>

            <input
              name="contactPerson"
              value={form.contactPerson}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

          {/* Contact Number */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Contact Number
            </label>

            <input
              name="contactNumber"
              value={form.contactNumber}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

          {/* Email */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

        </div>

      </div>

      {/* Address */}

      <div>

        <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">
          Address Information
        </h3>

        <div className="grid gap-5 md:grid-cols-2">

          {/* Address */}

          <div className="md:col-span-2">

            <label className="mb-2 block text-sm font-medium">
              Address *
            </label>

            <textarea
              rows={3}
              required
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

          {/* City */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              City
            </label>

            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

          {/* State */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              State
            </label>

            <input
              name="state"
              value={form.state}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

          {/* Country */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Country
            </label>

            <input
              name="country"
              value={form.country}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

          {/* Pincode */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Pincode
            </label>

            <input
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

        </div>

      </div>
            {/* Operations */}

      <div>

        <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">
          Operations
        </h3>

        <div className="grid gap-5 md:grid-cols-2">

          {/* Shift Pattern */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Shift Pattern
            </label>

            <select
              name="shiftPattern"
              value={form.shiftPattern}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E]"
            >
              <option value="General">General</option>
              <option value="Two Shift">Two Shift</option>
              <option value="Three Shift">Three Shift</option>
              <option value="Rotational">Rotational</option>
            </select>

          </div>

          {/* Status */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Status
            </label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E]"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Closed">Closed</option>
            </select>

          </div>

          {/* Working Hours Start */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Working Hours Start
            </label>

            <input
              type="time"
              name="start"
              value={form.workingHours.start}
              onChange={handleWorkingHours}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

          {/* Working Hours End */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Working Hours End
            </label>

            <input
              type="time"
              name="end"
              value={form.workingHours.end}
              onChange={handleWorkingHours}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

        </div>

      </div>

      {/* Contract */}

      <div>

        <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">
          Contract Details
        </h3>

        <div className="grid gap-5 md:grid-cols-2">

          <div>

            <label className="mb-2 block text-sm font-medium">
              Contract Start Date
            </label>

            <input
              type="date"
              name="contractStartDate"
              value={form.contractStartDate}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm font-medium">
              Contract End Date
            </label>

            <input
              type="date"
              name="contractEndDate"
              value={form.contractEndDate}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
            />

          </div>

        </div>

      </div>

      {/* Remarks */}

      <div>

        <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">
          Additional Information
        </h3>

        <label className="mb-2 block text-sm font-medium">
          Remarks
        </label>

        <textarea
          rows={4}
          name="remarks"
          value={form.remarks}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"
          placeholder="Enter additional notes..."
        />

      </div>

      {/* Footer */}

      <div className="flex items-center justify-end gap-3 border-t pt-6">

        <button
          type="button"
          onClick={() => setForm(initialState)}
          className="rounded-xl border border-slate-300 px-5 py-3 font-medium text-slate-700 hover:bg-slate-100"
        >
          Reset
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-[#0D3B8E] px-6 py-3 font-medium text-white transition hover:bg-[#082F74] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "Saving..."
            : defaultValues
            ? "Update Site"
            : "Create Site"}
        </button>

      </div>

    </form>
  );
}