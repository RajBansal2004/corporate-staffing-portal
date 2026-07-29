"use client";

import AttendanceRow from "./AttendanceRow";

export default function AttendanceTable({
  attendance = [],
  onView,
  onApprove,
  onCheckout,
  onDelete,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      <div className="overflow-x-auto">

        <table className="min-w-full border-collapse">

          <thead className="bg-slate-100 border-b border-slate-200">
            <tr>

              <th className="w-[170px] whitespace-nowrap px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Attendance No
              </th>

              <th className="w-[220px] whitespace-nowrap px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Employee
              </th>

              <th className="w-[260px] whitespace-nowrap px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Client
              </th>

              <th className="w-[220px] whitespace-nowrap px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Site
              </th>

              <th className="w-[120px] whitespace-nowrap px-6 py-4 text-center text-sm font-semibold text-slate-700">
                Date
              </th>

              <th className="w-[120px] whitespace-nowrap px-6 py-4 text-center text-sm font-semibold text-slate-700">
                Check In
              </th>

              <th className="w-[120px] whitespace-nowrap px-6 py-4 text-center text-sm font-semibold text-slate-700">
                Check Out
              </th>

              <th className="w-[90px] whitespace-nowrap px-6 py-4 text-center text-sm font-semibold text-slate-700">
                Hours
              </th>

              <th className="w-[90px] whitespace-nowrap px-6 py-4 text-center text-sm font-semibold text-slate-700">
                OT
              </th>

              <th className="w-[130px] whitespace-nowrap px-6 py-4 text-center text-sm font-semibold text-slate-700">
                Status
              </th>

              <th className="w-[130px] whitespace-nowrap px-6 py-4 text-center text-sm font-semibold text-slate-700">
                Mode
              </th>

              <th className="w-[170px] whitespace-nowrap px-6 py-4 text-center text-sm font-semibold text-slate-700">
                Actions
              </th>

            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">

            {attendance.length ? (

              attendance.map((item) => (

                <AttendanceRow
                  key={item._id}
                  attendance={item}
                  onView={onView}
                  onApprove={onApprove}
                  onCheckout={onCheckout}
                  onDelete={onDelete}
                />

              ))

            ) : (

              <tr>

                <td
                  colSpan={12}
                  className="py-20 text-center text-slate-500"
                >
                  No Attendance Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}