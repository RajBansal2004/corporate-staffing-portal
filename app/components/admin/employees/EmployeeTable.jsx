"use client";

import DataTable from "../common/DataTable";
import Pagination from "../common/Pagination";
import EmployeeRow from "./EmployeeRow";
import { employeeColumns } from "./columns";

export default function EmployeeTable({
  employees,
  loading,
  page,
  total,
  totalPages,
  limit,
  onPageChange,
  onDelete,
}) {
  return (
    <>
      <DataTable columns={employeeColumns}>

        {loading ? (

          <tr>
            <td
              colSpan={employeeColumns.length}
              className="py-16 text-center text-slate-500"
            >
              Loading Employees...
            </td>
          </tr>

        ) : employees.length === 0 ? (

          <tr>
            <td
              colSpan={employeeColumns.length}
              className="py-16 text-center text-slate-500"
            >
              No Employees Found
            </td>
          </tr>

        ) : (

          employees.map((employee) => (

            <EmployeeRow
              key={employee._id}
              employee={employee}
              onDelete={onDelete}
            />

          ))

        )}

      </DataTable>

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        totalRecords={total}
        perPage={limit}
        label="Employees"
        onPageChange={onPageChange}
      />
    </>
  );
}