"use client";

import {
  Search,
  Building2,
  MapPin,
  CalendarDays,
  RotateCcw,
  User,
  ClipboardCheck,
} from "lucide-react";

export default function AttendanceFilters({
  filters,
  onChange,
  onReset,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4">
      {/* Filters */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
        {/* Employee */}

        <div>

          <div className="relative">

            <User
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              placeholder="Employee ID"
              value={filters.employee}
              onChange={(e) =>
                onChange("employee", e.target.value)
              }
              className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />

          </div>

        </div>

        {/* Client */}

        <div>

          <div className="relative">

            <Building2
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              placeholder="Client ID"
              value={filters.client}
              onChange={(e) =>
                onChange("client", e.target.value)
              }
              className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />

          </div>

        </div>

        {/* Site */}

        <div>

          <div className="relative">

            <MapPin
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              placeholder="Site ID"
              value={filters.site}
              onChange={(e) =>
                onChange("site", e.target.value)
              }
              className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />

          </div>

        </div>

        {/* Status */}

        <div>

          <div className="relative">

            <ClipboardCheck
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={filters.status}
              onChange={(e) =>
                onChange("status", e.target.value)
              }
              className="w-full appearance-none rounded-xl border border-slate-300 py-2.5 pl-10 pr-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >

              <option value="">All Status</option>
              <option>Present</option>
              <option>Absent</option>
              <option>Leave</option>
              <option>Half Day</option>
              <option>Holiday</option>
              <option>Week Off</option>

            </select>

          </div>

        </div>

        {/* Reset */}

        <div className="flex items-end">

          <button
            onClick={onReset}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 font-medium text-white transition hover:bg-red-700"
          >

            <RotateCcw size={18} />

            Reset Filters

          </button>

        </div>

      </div>

    </div>
  );
}