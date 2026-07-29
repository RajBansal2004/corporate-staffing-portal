"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";

import { getEmployee } from "../../../services/employee.service";

import EmployeeProfile from "../../../components/admin/employees/EmployeeProfile";

export default function EmployeeViewPage() {
  const { id } = useParams();

  const [employee, setEmployee] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployee();
  }, []);

  const fetchEmployee = async () => {
    try {
      const res = await getEmployee(id);

      if (res.success) {
        setEmployee(res.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[70vh] flex items-center justify-center">
        <Loader2 className="animate-spin h-8 w-8 text-blue-700" />
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="h-[70vh] flex items-center justify-center">
        Employee not found
      </div>
    );
  }

  return <EmployeeProfile employee={employee} />;
}