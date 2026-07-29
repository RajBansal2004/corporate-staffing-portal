"use client";

import { useEffect, useState } from "react";

import {

    getAttendanceReport,

    getAttendanceReportFilters,

    exportAttendanceReport

} from "../../../services/report.service";

import AttendanceReportHeader from "../../../components/admin/reports/AttendanceReportHeader";
import AttendanceReportFilters from "../../../components/admin/reports/AttendanceReportFilters";
import AttendanceReportTable from "../../../components/admin/reports/AttendanceReportTable";

import Pagination from "../../../components/admin/common/Pagination";

export default function AttendanceReportPage() {

    const [attendance, setAttendance] = useState([]);

    const [filters, setFilters] = useState({});

    const [loading, setLoading] = useState(true);

    const [pagination, setPagination] = useState({});

    const [page, setPage] = useState(1);

    const limit = 10;

    const [search, setSearch] = useState("");

    const [branch, setBranch] = useState("");

    const [department, setDepartment] = useState("");

    const [employee, setEmployee] = useState("");

    const [client, setClient] = useState("");

    const [site, setSite] = useState("");

    const [deployment, setDeployment] = useState("");

    const [status, setStatus] = useState("");

    const [attendanceMode, setAttendanceMode] = useState("");

    const [dateFrom, setDateFrom] = useState("");

    const [dateTo, setDateTo] = useState("");

    const loadData = async () => {

        setLoading(true);

        try {

            const [report, dropdowns] = await Promise.all([

                getAttendanceReport({

                    page,

                    limit,

                    search,

                    branch,

                    department,

                    employee,

                    client,

                    site,

                    deployment,

                    status,

                    attendanceMode,

                    dateFrom,

                    dateTo

                }),

                getAttendanceReportFilters()

            ]);

            setAttendance(report.data);

            setPagination(report.pagination);

            setFilters(dropdowns.data);

        }

        finally {

            setLoading(false);

        }

    };
    const exportExcel = async () => {

    try {

        const blob = await exportAttendanceReport({

            page,

            limit,

            search,

            branch,

            department,

            employee,

            client,

            site,

            deployment,

            status,

            attendanceMode,

            dateFrom,

            dateTo,

        });

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "Attendance_Report.xlsx";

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

            <AttendanceReportHeader

                onExport={exportExcel}

            />

            <AttendanceReportFilters

                filters={filters}

                search={search}
                setSearch={setSearch}

                branch={branch}
                setBranch={setBranch}

                department={department}
                setDepartment={setDepartment}

                employee={employee}
                setEmployee={setEmployee}

                client={client}
                setClient={setClient}

                site={site}
                setSite={setSite}

                deployment={deployment}
                setDeployment={setDeployment}

                status={status}
                setStatus={setStatus}

                attendanceMode={attendanceMode}
                setAttendanceMode={setAttendanceMode}

                dateFrom={dateFrom}
                setDateFrom={setDateFrom}

                dateTo={dateTo}
                setDateTo={setDateTo}

                onSearch={loadData}

                onReset={() => {

                    setSearch("");

                    setBranch("");

                    setDepartment("");

                    setEmployee("");

                    setClient("");

                    setSite("");

                    setDeployment("");

                    setStatus("");

                    setAttendanceMode("");

                    setDateFrom("");

                    setDateTo("");

                }}

            />

            <AttendanceReportTable

                attendance={attendance}

                loading={loading}

            />

            <Pagination

                currentPage={pagination.page || 1}

                totalPages={pagination.totalPages || 1}

                totalRecords={pagination.total || 0}

                perPage={limit}

                label="Attendance"

                onPageChange={setPage}

            />

        </div>

    );

}