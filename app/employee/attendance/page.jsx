"use client";

import { useEffect, useState } from "react";

import {
    getTodayAttendance,
    getAttendanceHistory,
    employeeCheckIn,
    employeeCheckOut,
} from "../../services/employeeAttendance.service";

import AttendanceHeader from "../../components/employee/attendance/AttendanceHeader";
import AttendanceSummary from "../../components/employee/attendance/AttendanceSummary";
import AttendanceToolbar from "../../components/employee/attendance/AttendanceToolbar";
import AttendanceTable from "../../components/employee/attendance/AttendanceTable";
import AttendanceDetailsModal from "../../components/employee/attendance/AttendanceDetailsModal";
import AttendanceSkeleton from "../../components/employee/attendance/AttendanceSkeleton";

import Pagination from "../../components/admin/common/Pagination";

export default function EmployeeAttendancePage() {

    const [today, setToday] = useState(null);
    const [attendance, setAttendance] = useState([]);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [selectedAttendance, setSelectedAttendance] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    const [page, setPage] = useState(1);
    const [limit] = useState(10);

    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    const [search, setSearch] = useState("");
    const [month, setMonth] = useState("");
    const [status, setStatus] = useState("");

    const loadAttendance = async () => {

        try {

            setLoading(true);

            const [todayRes, historyRes] = await Promise.all([
                getTodayAttendance(),
                getAttendanceHistory(page, limit),
            ]);

            if (todayRes.success) {

                setToday(todayRes.data);

            }

            if (historyRes.success) {

                setAttendance(historyRes.data || []);

                setTotalPages(historyRes.totalPages || 1);

                setTotalRecords(historyRes.total || 0);

            }

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadAttendance();

    }, [page]);

    const handleCheckIn = async () => {

        try {

            setSubmitting(true);

            await employeeCheckIn({

                attendanceMode: "Mobile GPS",

            });

            loadAttendance();

        } finally {

            setSubmitting(false);

        }

    };

    const handleCheckOut = async () => {

        try {

            setSubmitting(true);

            await employeeCheckOut({

                checkOutLocation: {},

            });

            loadAttendance();

        } finally {

            setSubmitting(false);

        }

    };

    const handleView = (row) => {

        setSelectedAttendance(row);

        setModalOpen(true);

    };

    const filteredAttendance = attendance.filter((item) => {

        const searchText = search.toLowerCase();

        const client = item.client?.companyName?.toLowerCase() || "";

        const site = item.site?.siteName?.toLowerCase() || "";

        const matchesSearch =
            client.includes(searchText) ||
            site.includes(searchText);

        const matchesStatus =
            !status || item.status === status;

        const matchesMonth =
            !month ||
            new Date(item.attendanceDate)
                .toISOString()
                .slice(0, 7) === month;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesMonth
        );

    });

    if (loading) {

        return <AttendanceSkeleton />;

    }

    return (

        <div className="space-y-6">

            <AttendanceHeader
                today={today}
                submitting={submitting}
                onCheckIn={handleCheckIn}
                onCheckOut={handleCheckOut}
            />

            <AttendanceSummary
                attendance={attendance}
            />

            <AttendanceToolbar

                search={search}
                setSearch={setSearch}

                month={month}
                setMonth={setMonth}

                status={status}
                setStatus={setStatus}

                onReset={() => {

                    setSearch("");

                    setMonth("");

                    setStatus("");

                }}

                onExport={() => {

                    console.log("Export");

                }}

            />

            <AttendanceTable

                attendance={filteredAttendance}

                onView={handleView}

            />

            <Pagination

                currentPage={page}

                totalPages={totalPages}

                totalRecords={totalRecords}

                perPage={limit}

                label="Attendance Records"

                onPageChange={setPage}

            />

            <AttendanceDetailsModal

                open={modalOpen}

                attendance={selectedAttendance}

                onClose={() => {

                    setModalOpen(false);

                    setSelectedAttendance(null);

                }}

            />

        </div>

    );

}