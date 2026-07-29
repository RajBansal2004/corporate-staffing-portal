"use client";

import Link from "next/link";
import {
  Eye,
  Pencil,
  IndianRupee,
  Calendar,
  User,
} from "lucide-react";
import Pagination from "../../../../components/admin/common/Pagination"

export default function EmployeeSalaryTable({

  salaries = [],

  loading,

  page,

  limit,

  total,

  totalPages,

  onPageChange,

}) {

  if (loading) {

    return (

      <div className="bg-white rounded-3xl shadow-sm border p-10 text-center">

        Loading Salary Records...

      </div>

    );

  }

  return (

    <div className="bg-white rounded-3xl shadow-sm overflow-hidden">

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1450px] border-collapse">

            <thead className="border-b border-slate-200 bg-slate-100">

              <tr>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 whitespace-nowrap">
                  Employee
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 whitespace-nowrap">
                  Salary Structure
                </th>

                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700 whitespace-nowrap">
                  Gross Salary
                </th>

                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700 whitespace-nowrap">
                  Monthly CTC
                </th>

                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700 whitespace-nowrap">
                  Annual CTC
                </th>

                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700 whitespace-nowrap">
                  Effective Date
                </th>

                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700 whitespace-nowrap">
                  Status
                </th>

                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700 whitespace-nowrap">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody className="divide-y divide-slate-100">

              {salaries.length === 0 ? (

                <tr>

                  <td
                    colSpan={8}
                    className="py-20 text-center text-slate-500"
                  >

                    No Salary Assigned

                  </td>

                </tr>

              ) : (

                salaries.map((item) => (

                  <tr
                    key={item._id}
                    className="transition-all duration-200 hover:bg-blue-50/40"
                  >

                    {/* Employee */}

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100">

                          <User
                            size={18}
                            className="text-[#0D3B8E]"
                          />

                        </div>

                        <div>

                          <p className="font-semibold text-slate-800">

                            {item.employee?.name}

                          </p>

                          <p className="text-xs text-slate-500">

                            {item.employee?.employeeCode}

                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Structure */}

                    <td className="px-6 py-5">

                      <span className="font-medium text-slate-700">

                        {item.salaryStructure?.structureName}

                      </span>

                    </td>

                    {/* Gross */}

                    <td className="px-6 py-5 text-right">

                      <span className="font-semibold text-emerald-600">

                        ₹ {Number(item.grossSalary).toLocaleString()}

                      </span>

                    </td>

                    {/* Monthly */}

                    <td className="px-6 py-5 text-right">

                      <span className="font-semibold text-blue-600">

                        ₹ {Number(item.monthlyCTC).toLocaleString()}

                      </span>

                    </td>

                    {/* Annual */}

                    <td className="px-6 py-5 text-right">

                      <span className="font-semibold text-purple-600">

                        ₹ {Number(item.annualCTC).toLocaleString()}

                      </span>

                    </td>

                    {/* Effective */}

                    <td className="px-6 py-5 text-center">

                      <div className="flex items-center justify-center gap-2 text-slate-600">

                        <Calendar size={15} />

                        {new Date(item.effectiveFrom).toLocaleDateString()}

                      </div>

                    </td>

                    {/* Status */}

                    <td className="px-6 py-5 text-center">

                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                          }`}
                      >

                        {item.status}

                      </span>

                    </td>

                    {/* Actions */}

                    <td className="px-6 py-5">

                      <div className="flex justify-center gap-2">

                        <Link
                          href={`/admin/employee-salary/${item.employee._id}`}
                          className="rounded-lg border border-slate-200 p-2 transition hover:border-blue-300 hover:bg-blue-50"
                        >

                          <Eye
                            size={17}
                            className="text-blue-600"
                          />

                        </Link>

                        <Link
                          href={`/admin/employee-salary/${item._id}/revise`}
                          className="rounded-lg border border-slate-200 p-2 transition hover:border-amber-300 hover:bg-amber-50"
                        >

                          <Pencil
                            size={17}
                            className="text-amber-600"
                          />

                        </Link>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

   <Pagination
    currentPage={page}
    totalPages={totalPages}
    totalRecords={total}
    perPage={limit}
    label="Salary Records"
    onPageChange={onPageChange}
/>
    </div>

  );

}