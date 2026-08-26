"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";
import Pagination from "../../components/admin/common/Pagination";

import NoticeSearch from "../../components/admin/notices/NoticeSearch";
import NoticeTable from "../../components/admin/notices/NoticeTable";

import {
    getNotices,
    getNoticeDashboard,
    deleteNotice,
} from "../../services/notice.service";

export default function NoticesPage() {

    const router = useRouter();

    const [notices, setNotices] =
        useState([]);

    const [dashboard, setDashboard] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const [search, setSearch] =
        useState("");

    const [status, setStatus] =
        useState("");

    const [type, setType] =
        useState("");

    const [page, setPage] =
        useState(1);

    const [totalPages, setTotalPages] =
        useState(1);


    // =====================================================
    // Dashboard
    // =====================================================

    const loadDashboard = async () => {

        try {

            const response =
                await getNoticeDashboard();

            setDashboard(
                response.data
            );

        } catch (error) {

            console.error(error);

            toast.error(
                "Unable to load notice statistics."
            );

        }

    };


    // =====================================================
    // Notices
    // =====================================================

    const loadNotices = async () => {

        try {

            setLoading(true);

            const response =
                await getNotices(
                    page,
                    10,
                    {
                        search,
                        status,
                        type,
                    }
                );

            setNotices(
                response.data || []
            );

            setTotalPages(
                response.totalPages || 1
            );

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to load notices."
            );

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // Initial Dashboard
    // =====================================================

    useEffect(() => {

        loadDashboard();

    }, []);


    // =====================================================
    // Listing
    // =====================================================

    useEffect(() => {

        loadNotices();

    }, [
        page,
        search,
        status,
        type,
    ]);


    // =====================================================
    // Search
    // =====================================================

    const handleSearch = (
        value
    ) => {

        setPage(1);

        setSearch(value);

    };


    // =====================================================
    // Status
    // =====================================================

    const handleStatus = (
        value
    ) => {

        setPage(1);

        setStatus(value);

    };


    // =====================================================
    // Type
    // =====================================================

    const handleType = (
        value
    ) => {

        setPage(1);

        setType(value);

    };


    // =====================================================
    // View
    // =====================================================

    const handleView = (
        notice
    ) => {

        router.push(
            `/admin/notices/${notice._id}`
        );

    };


    // =====================================================
    // Edit
    // =====================================================

    const handleEdit = (
        notice
    ) => {

        router.push(
            `/admin/notices/${notice._id}/edit`
        );

    };


    // =====================================================
    // Delete
    // =====================================================

    const handleDelete = async (
        id
    ) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this notice?"
            );

        if (!confirmed) return;


        try {

            await deleteNotice(id);

            toast.success(
                "Notice deleted successfully."
            );


            /*
             * Reload both.
             */

            await Promise.all([
                loadNotices(),
                loadDashboard(),
            ]);

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to delete notice."
            );

        }

    };


    return (

        <div className="space-y-6">

            {/* =====================================================
                Header
            ===================================================== */}

            <PageHeader

                title="Notice Management"

                description="Manage company notices, announcements and important updates."

                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Notices",
                    },
                ]}

                buttonText="Add Notice"

                buttonLink="/admin/notices/create"

            />


            {/* =====================================================
                Search & Filters
            ===================================================== */}

            <div className="
                rounded-3xl
                border
                border-slate-200/70
                bg-white
                p-5
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
            ">

                <NoticeSearch

                    value={search}

                    status={status}

                    type={type}

                    onChange={
                        handleSearch
                    }

                    onStatusChange={
                        handleStatus
                    }

                    onTypeChange={
                        handleType
                    }

                />

            </div>


            {/* =====================================================
                Table
            ===================================================== */}

            {loading ? (

                <div className="
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    p-12
                    text-center
                    text-sm
                    text-slate-500
                ">

                    Loading notices...

                </div>

            ) : notices.length > 0 ? (

                <NoticeTable

                    notices={
                        notices
                    }

                    onView={
                        handleView
                    }

                    onEdit={
                        handleEdit
                    }

                    onDelete={
                        handleDelete
                    }

                />

            ) : (

                <EmptyState

                    title="No Notices"

                    description={
                        search ||
                        status ||
                        type
                            ? "No notices match your current filters."
                            : "No notices have been created yet."
                    }

                />

            )}


            {/* =====================================================
                Pagination
            ===================================================== */}

            <Pagination

                currentPage={
                    page
                }

                totalPages={
                    totalPages
                }

                totalRecords={
                    dashboard?.total ||
                    notices.length
                }

                perPage={10}

                label="Notices"

                onPageChange={
                    setPage
                }

            />

        </div>

    );

}


// =====================================================
// Stat Card
// =====================================================

function StatCard({
    label,
    value,
    type = "default",
}) {

    const valueClass = {

        default:
            "text-slate-900",

        active:
            "text-emerald-600",

        inactive:
            "text-slate-500",

        warning:
            "text-amber-600",

    }[type];


    return (

        <div className="
            rounded-2xl
            border
            border-slate-200/70
            bg-white
            p-5
            shadow-[0_2px_16px_rgba(15,23,42,0.04)]
        ">

            <p className="
                text-xs
                font-semibold
                uppercase
                tracking-wide
                text-slate-400
            ">

                {label}

            </p>


            <p className={`
                mt-2
                text-2xl
                font-bold
                ${valueClass}
            `}>

                {value}

            </p>

        </div>

    );

}