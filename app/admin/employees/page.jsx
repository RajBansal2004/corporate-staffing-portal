"use client";

import PageHeader from "../../components/admin/common/PageHeader";
import DataFilters from "../../components/admin/common/DataFilters";
import EmployeeTable from "../../components/admin/employees/EmployeeTable";

import useEmployees from "../../hooks/useEmployees";

export default function EmployeesPage() {

  const {

    employees,

    loading,

    page,

    limit,

    total,

    totalPages,

    keyword,

    department,

    branch,

    status,

    setKeyword,

    setDepartment,

    setBranch,

    setStatus,

    setPage,

    removeEmployee,

  } = useEmployees();

  return (

    <div className="space-y-6">

      <PageHeader

        title="Employees"

        breadcrumb={[

          {

            label: "Dashboard",

            href: "/admin/dashboard",

          },

          {

            label: "Employees",

          },

        ]}

        buttonText="Add Employee"

        buttonLink="/admin/employees/create"

      />

      <DataFilters

        searchPlaceholder="Search Employee..."

        searchValue={keyword}

        onSearch={setKeyword}

        filters={[

          {

            placeholder: "Department",

            value: department,

            onChange: setDepartment,

            options: [

              "HR",

              "Accounts",

              "Administration",

              "Security",

            ],

          },

          {

            placeholder: "Branch",

            value: branch,

            onChange: setBranch,

            options: [

              "Delhi",

              "Noida",

              "Lucknow",

              "Mumbai",

            ],

          },

          {

            placeholder: "Status",

            value: status,

            onChange: setStatus,

            options: [

              "Active",

              "Inactive",

            ],

          },

        ]}

      />

      <EmployeeTable

        employees={employees}

        loading={loading}

        page={page}

        limit={limit}

        total={total}

        totalPages={totalPages}

        onPageChange={setPage}

        onDelete={removeEmployee}

      />

    </div>

  );

}