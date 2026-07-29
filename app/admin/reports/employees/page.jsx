"use client";

import { useEffect, useState } from "react";

import {
    getEmployeeReport,
    getEmployeeReportFilters,
    exportEmployeeReport,
} from "../../../services/report.service";

import EmployeeReportHeader from "../../../components/admin/reports/EmployeeReportHeader";
import EmployeeReportFilters from "../../../components/admin/reports/EmployeeReportFilters";
import EmployeeReportTable from "../../../components/admin/reports/EmployeeReportTable";

import Pagination from "../../../components/admin/common/Pagination";

export default function EmployeeReportPage() {

    const [employees, setEmployees] = useState([]);

    const [filters, setFilters] = useState({});

    const [loading, setLoading] = useState(true);

    const [page, setPage] = useState(1);

    const [limit] = useState(10);

    const [pagination, setPagination] = useState({});

    const [search, setSearch] = useState("");

    const [branch, setBranch] = useState("");

    const [department, setDepartment] = useState("");

    const [designation, setDesignation] = useState("");

    const [status, setStatus] = useState("");

    const loadData = async () => {

        try {

            setLoading(true);

            const [report, dropdowns] = await Promise.all([

                getEmployeeReport({

                    page,

                    limit,

                    search,

                    branch,

                    department,

                    designation,

                    status,

                }),

                getEmployeeReportFilters(),

            ]);

            setEmployees(report.data);

            setPagination(report.pagination);

            setFilters(dropdowns.data);

        }

        finally {

            setLoading(false);

        }

    };
const exportExcel = async () => {

    try {

        const blob = await exportEmployeeReport({

            page,

            limit,

            search,

            branch,

            department,

            designation,

            status,

        });

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "Employee_Report.xlsx";

        document.body.appendChild(link);

        link.click();

        link.remove();

        window.URL.revokeObjectURL(url);

    } catch (err) {

        console.error(err);

    }

};
    useEffect(() => {

        loadData();

    }, [page]);

    return (

        <div className="space-y-6">

            <EmployeeReportHeader
                 onExport={exportExcel}
            />

            <EmployeeReportFilters

                filters={filters}

                search={search}
                setSearch={setSearch}

                branch={branch}
                setBranch={setBranch}

                department={department}
                setDepartment={setDepartment}

                designation={designation}
                setDesignation={setDesignation}

                status={status}
                setStatus={setStatus}

                onSearch={loadData}

                onReset={() => {

                    setSearch("");

                    setBranch("");

                    setDepartment("");

                    setDesignation("");

                    setStatus("");

                }}

            />

            <EmployeeReportTable

                employees={employees}

                loading={loading}

            />

            <Pagination

                currentPage={pagination.page || 1}

                totalPages={pagination.totalPages || 1}

                totalRecords={pagination.total || 0}

                perPage={limit}

                label="Employees"

                onPageChange={setPage}

            />

        </div>

    );

}