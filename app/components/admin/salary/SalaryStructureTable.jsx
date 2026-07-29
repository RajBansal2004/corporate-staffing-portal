"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Pencil,
  Trash2,
  Building2,
  MapPin,
  Briefcase,
  Layers,
} from "lucide-react";

import Pagination from "../common/Pagination";

export default function SalaryStructureTable({
  structures = [],
  loading,
  onEdit,
  onDelete,
  page = 1,
  total = 0,
  totalPages = 1,
  limit = 10,
  onPageChange,
}) {
  const [search, setSearch] = useState("");

  const filteredData = useMemo(() => {
    if (!search.trim()) return structures;

    const keyword = search.toLowerCase();

    return structures.filter((item) =>
      item.structureName?.toLowerCase().includes(keyword) ||
      item.structureCode?.toLowerCase().includes(keyword) ||
      item.client?.companyName?.toLowerCase().includes(keyword) ||
      item.site?.siteName?.toLowerCase().includes(keyword) ||
      item.department?.toLowerCase().includes(keyword) ||
      item.designation?.toLowerCase().includes(keyword)
    );
  }, [search, structures]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-20 text-center">
        Loading Salary Structures...
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}

      <div className="flex flex-col items-center justify-between gap-5 border-b border-slate-200 px-6 py-5 lg:flex-row">

        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Salary Structures
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage all salary structures.
          </p>
        </div>

        <div className="relative w-full lg:w-80">

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Salary Structure..."
            className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 outline-none focus:border-[#0D3B8E]"
          />

        </div>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="min-w-full table-fixed">

          <thead className="bg-slate-50">

            <tr className="border-b">

              <th className="w-16 px-4 py-4 text-left text-sm font-semibold">
                #
              </th>

              <th className="w-64 px-4 py-4 text-left text-sm font-semibold">
                Structure
              </th>

              <th className="w-72 px-4 py-4 text-left text-sm font-semibold">
                Client / Site
              </th>

              <th className="w-56 px-4 py-4 text-left text-sm font-semibold">
                Department
              </th>

              <th className="w-72 px-4 py-4 text-left text-sm font-semibold">
                Salary Heads
              </th>

              <th className="w-36 px-4 py-4 text-right text-sm font-semibold">
                Gross
              </th>

              <th className="w-36 px-4 py-4 text-right text-sm font-semibold">
                Monthly
              </th>

              <th className="w-36 px-4 py-4 text-right text-sm font-semibold">
                Annual
              </th>

              <th className="w-28 px-4 py-4 text-center text-sm font-semibold">
                Status
              </th>

              <th className="w-32 px-4 py-4 text-center text-sm font-semibold">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredData.length === 0 ? (

              <tr>

                <td colSpan={10} className="py-24 text-center">

                  <div className="flex flex-col items-center">

                    <Layers size={55} className="text-slate-300" />

                    <h3 className="mt-5 text-lg font-semibold">
                      No Salary Structure Found
                    </h3>

                    <p className="text-slate-500">
                      No data available.
                    </p>

                  </div>

                </td>

              </tr>

            ) : (

              filteredData.map((item, index) => (

                <tr
                  key={item._id}
                  className="border-b hover:bg-blue-50 transition"
                >

                  {/* SR NO */}

                  <td className="px-4 py-5 align-middle">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 font-semibold">

                      {(Number(page) - 1) * Number(limit) + index + 1}

                    </div>

                  </td>
                                    {/* STRUCTURE */}

                  <td className="px-4 py-5 align-middle">

                    <div className="flex min-h-[70px] flex-col justify-center">

                      <h3 className="truncate font-semibold text-slate-800">
                        {item.structureName || "-"}
                      </h3>

                      <span className="mt-2 inline-flex w-fit rounded-lg bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                        {item.structureCode || "-"}
                      </span>

                    </div>

                  </td>

                  {/* CLIENT & SITE */}

                  <td className="px-4 py-5 align-middle">

                    <div className="flex min-h-[70px] flex-col justify-center gap-2">

                      <div className="flex items-center gap-2">

                        <Building2
                          size={16}
                          className="text-blue-600"
                        />

                        <span className="truncate font-medium text-slate-700">
                          {item.client?.companyName || "-"}
                        </span>

                      </div>

                      <div className="flex items-center gap-2">

                        <MapPin
                          size={15}
                          className="text-red-500"
                        />

                        <span className="truncate text-sm text-slate-500">
                          {item.site?.siteName || "-"}
                        </span>

                      </div>

                    </div>

                  </td>

                  {/* DEPARTMENT */}

                  <td className="px-4 py-5 align-middle">

                    <div className="flex min-h-[70px] flex-col justify-center">

                      <div className="flex items-center gap-2">

                        <Briefcase
                          size={16}
                          className="text-slate-500"
                        />

                        <span className="font-medium text-slate-700">
                          {item.department || "-"}
                        </span>

                      </div>

                      <span className="mt-1 text-sm text-slate-500">
                        {item.designation || "-"}
                      </span>

                    </div>

                  </td>

                  {/* SALARY HEADS */}

                  <td className="px-4 py-5 align-middle">

                    <div className="flex flex-wrap gap-2">

                      {item.salaryHeads?.slice(0, 3).map((row, i) => (

                        <span
                          key={i}
                          className="rounded-lg bg-sky-50 px-2 py-1 text-xs font-medium text-sky-700"
                        >
                          {row.head?.headName}
                        </span>

                      ))}

                      {item.salaryHeads?.length > 3 && (

                        <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">

                          +{item.salaryHeads.length - 3} More

                        </span>

                      )}

                    </div>

                  </td>

                  {/* GROSS */}

                  <td className="px-4 py-5 text-right align-middle">

                    <span className="font-semibold text-green-600">

                      ₹{Number(item.grossSalary ?? 0).toLocaleString()}

                    </span>

                  </td>

                  {/* MONTHLY */}

                  <td className="px-4 py-5 text-right align-middle">

                    <span className="font-semibold text-blue-700">

                      ₹{Number(item.monthlyCTC ?? 0).toLocaleString()}

                    </span>

                  </td>

                  {/* ANNUAL */}

                  <td className="px-4 py-5 text-right align-middle">

                    <span className="font-semibold text-purple-700">

                      ₹{Number(item.annualCTC ?? 0).toLocaleString()}

                    </span>

                  </td>

                  {/* STATUS */}

                  <td className="px-4 py-5 text-center align-middle">

                    <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">

                      Active

                    </span>

                  </td>

                  {/* ACTION */}

                  <td className="px-4 py-5 text-center align-middle">

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() => onEdit(item)}
                        className="rounded-lg border border-blue-200 bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => onDelete(item._id)}
                        className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 transition hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        totalRecords={total}
        perPage={limit}
        label="Salary Structures"
        onPageChange={onPageChange}
      />

    </div>

  );

}