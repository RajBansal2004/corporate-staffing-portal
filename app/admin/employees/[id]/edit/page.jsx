"use client";

import { useParams } from "next/navigation";
import EmployeeForm from "../../../../components/admin/employees/EmployeeForm";

export default function EditEmployeePage() {

  const { id } = useParams();

  return (
    <EmployeeForm
      mode="edit"
      employeeId={id}
    />
  );

}