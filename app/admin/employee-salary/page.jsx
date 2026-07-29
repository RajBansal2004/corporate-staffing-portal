"use client";

import PageHeader from "../../components/admin/common/PageHeader";
import DataFilters from "../../components/admin/common/DataFilters";
import EmployeeSalaryTable from "../../components/admin/employees/sections/EmployeeSalaryTable";
import useEmployeeSalary from "../../hooks/useEmployeeSalary";

export default function EmployeeSalaryPage() {

  const {

    salaryList,

    loading,

    page,

    total,

    totalPages,

    setPage,

  } = useEmployeeSalary();

  return (

    <div className="space-y-6">

      <PageHeader

        title="Employee Salary"

        breadcrumb={[

          {

            label: "Dashboard",

            href: "/admin/dashboard",

          },

          {

            label: "Employee Salary",

          },

        ]}

        buttonText="Assign Salary"

        buttonLink="/admin/employee-salary/create"

      />

      <DataFilters

        searchPlaceholder="Search Employee..."

        searchValue=""

        onSearch={() => {}}

        filters={[]}

      />

      <EmployeeSalaryTable

        salaries={salaryList}

        loading={loading}

        page={page}

        limit={10}

        total={total}

        totalPages={totalPages}

        onPageChange={setPage}

      />

    </div>

  );

}