"use client";

import StatusBadge from "../common/StatusBadge";
import ActionButtons from "../common/ActionButtons";

export default function EmployeeRow({
  employee,
  onDelete,
}) {
  const formatDate = (date) => {
    if (!date) return "-";

    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(date));
  };
  return (
    <tr
      className="
      border-b
      border-[#EEF2F7]
      hover:bg-[#F8FBFF]
      transition-all
      duration-200
      "
    >
      {/* Employee Code */}

      <td className="px-6 py-5">
        <span className="font-semibold text-[#0D3B8E]">
          {employee.employeeCode}
        </span>
      </td>

      {/* Employee */}

      <td className="px-6 py-5">
        <div>

          <h4 className="font-semibold text-[#1D2939]">
            {employee.user?.name || "-"}
          </h4>

          <p className="text-sm text-slate-500 mt-1">
            {employee.user?.email || "-"}
          </p>

        </div>
      </td>

      {/* Department */}

      <td className="px-6 py-5 text-slate-600">
        {employee.department || "-"}
      </td>

      {/* Branch */}

      <td className="px-6 py-5 text-slate-600">
        {employee.branch || "-"}
      </td>

      {/* Joining Date */}

      <td className="px-6 py-5 text-slate-600">
        {employee.joiningDate?.substring(0, 10)}
      </td>

      {/* Status */}

      <td className="px-6 py-5 text-center">
        <StatusBadge
          status={employee.status}
        />
      </td>

      {/* Actions */}

      <td className="px-6 py-5">

        <ActionButtons

          viewLink={`/admin/employees/${employee._id}`}

          editLink={`/admin/employees/${employee._id}/edit`}

          onDelete={() =>
            onDelete(employee._id)
          }

        />

      </td>

    </tr>
  );
}