"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";

import {
  getEmployees,
  deleteEmployee,
} from "../services/employee.service";

export default function useEmployees() {
  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);

  const [limit] = useState(10);

  const [total, setTotal] = useState(0);

  const [totalPages, setTotalPages] =
    useState(1);

  const [keyword, setKeyword] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const [branch, setBranch] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [employeeType, setEmployeeType] =
    useState("");

 const fetchEmployees = async () => {

  try {

    setLoading(true);

    const res = await getEmployees(
      page,
      limit,
      {
        keyword,
        department,
        branch,
        status,
        employeeType,
      }
    );

    console.log(res);

    setEmployees(res.data || []);

    setTotal(res.total || 0);

    setTotalPages(res.totalPages || 1);

  } catch (error) {

    console.log(error);

    toast.error("Unable to fetch employees");

  } finally {

    setLoading(false);

  }

};

const removeEmployee = async (id) => {

  try {

    const res = await deleteEmployee(id);

    toast.success(res.message);

    fetchEmployees();

  } catch (error) {

    console.log(error);

    toast.error(
      error?.response?.data?.message ||
      "Delete Failed"
    );

  }

};

  useEffect(() => {

    fetchEmployees();

  }, [

    page,

    keyword,

    department,

    branch,

    status,

    employeeType,

  ]);

  return {

    loading,

    employees,

    page,

    limit,

    total,

    totalPages,

    keyword,

    department,

    branch,

    status,

    employeeType,

    setKeyword,

    setDepartment,

    setBranch,

    setStatus,

    setEmployeeType,

    setPage,

    fetchEmployees,

    removeEmployee,

  };
}