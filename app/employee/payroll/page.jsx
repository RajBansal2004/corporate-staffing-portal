"use client";



import PayrollFilter from "../../components/employee/payroll/PayrollFilter";
import PayrollSummaryCard from "../../components/employee/payroll/PayrollSummaryCard";
import PayrollTable from "../../components/employee/payroll/PayrollTable";
import useEmployeePayroll from "../../hooks/useEmployeePayroll";

export default function EmployeePayrollPage() {

    const {

        payrolls,

        latestPayroll,

        loading,

        page,

        totalPages,

        month,

        year,

        status,

        setMonth,

        setYear,

        setStatus,

        setPage,

    } = useEmployeePayroll();

    return (

        <div className="space-y-6">
            <PayrollSummaryCard

                payroll={latestPayroll}

                loading={loading}

            />

            {/* Filters */}

            <PayrollFilter

                month={month}

                year={year}

                status={status}

                onMonthChange={setMonth}

                onYearChange={setYear}

                onStatusChange={setStatus}

            />

            {/* Payroll Table */}

            <PayrollTable

                payrolls={payrolls}

                loading={loading}

                page={page}

                totalPages={totalPages}

                onPageChange={setPage}

            />

        </div>

    );

}