"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";
import Pagination from "../../components/admin/common/Pagination";

import CertificationSearch from "../../components/admin/certifications/CertificationSearch";
import CertificationTable from "../../components/admin/certifications/CertificationTable";

import {
    getCertifications,
    getCertificationDashboard,
    deleteCertification,
} from "../../services/certification.service";


export default function CertificationsPage() {

    const [certifications, setCertifications] =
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
                await getCertificationDashboard();

            setDashboard(
                response.data
            );

        } catch (error) {

            console.error(error);

            toast.error(
                "Unable to load certification statistics."
            );

        }

    };


    // =====================================================
    // List
    // =====================================================

    const loadCertifications = async () => {

        try {

            setLoading(true);

            const response =
                await getCertifications(
                    page,
                    10,
                    {
                        search,
                        status,
                        type,
                    }
                );

            setCertifications(
                response.data || []
            );

            setTotalPages(
                response.totalPages || 1
            );

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to load certifications."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadDashboard();

    }, []);


    useEffect(() => {

        loadCertifications();

    }, [
        page,
        search,
        status,
        type,
    ]);


    // =====================================================
    // Delete
    // =====================================================

    const handleDelete = async (id) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this certification?"
            );

        if (!confirmed) return;

        try {

            await deleteCertification(id);

            toast.success(
                "Certification deleted successfully."
            );

            await loadCertifications();

            await loadDashboard();

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to delete certification."
            );

        }

    };


    // =====================================================
    // View
    // =====================================================

    const handleView = (certification) => {

        window.location.href =
            `/admin/certifications/${certification._id}`;

    };


    // =====================================================
    // Edit
    // =====================================================

    const handleEdit = (certification) => {

        window.location.href =
            `/admin/certifications/${certification._id}/edit`;

    };


    // =====================================================
    // Reset
    // =====================================================

    const handleReset = () => {

        setPage(1);

        setSearch("");

        setStatus("");

        setType("");

    };


    return (

        <div className="space-y-6">

            <PageHeader

                title="Certification Management"

                description="Manage statutory registrations, certificates and compliance records."

                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Certifications",
                    },
                ]}

                buttonText="Add Certification"

                buttonLink="/admin/certifications/create"

            />


            {/* =====================================================
                Stats
            ===================================================== */}

            <div className="
                grid
                grid-cols-1
                gap-4
                sm:grid-cols-2
                lg:grid-cols-4
            ">

                <Stat
                    label="Total"
                    value={
                        dashboard?.total ?? 0
                    }
                />

                <Stat
                    label="Active"
                    value={
                        dashboard?.active ?? 0
                    }
                    green
                />

                <Stat
                    label="Inactive"
                    value={
                        dashboard?.inactive ?? 0
                    }
                />

                <Stat
                    label="Expiring in 30 Days"
                    value={
                        dashboard?.expiring ?? 0
                    }
                    warning
                />

            </div>


            {/* =====================================================
                Search
            ===================================================== */}

            <div className="
                rounded-3xl
                border
                border-slate-200/70
                bg-white
                p-5
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
            ">

                <CertificationSearch

                    value={search}

                    status={status}

                    type={type}

                    onChange={(value) => {

                        setPage(1);

                        setSearch(value);

                    }}

                    onStatusChange={(value) => {

                        setPage(1);

                        setStatus(value);

                    }}

                    onTypeChange={(value) => {

                        setPage(1);

                        setType(value);

                    }}

                    onReset={
                        handleReset
                    }

                />

            </div>


            {/* =====================================================
                Table
            ===================================================== */}

            {loading ? (

                <div className="
                    rounded-2xl
                    bg-white
                    p-12
                    text-center
                    text-sm
                    text-slate-500
                ">
                    Loading certifications...
                </div>

            ) : certifications.length > 0 ? (

                <CertificationTable

                    certifications={
                        certifications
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

                    title="No Certifications"

                    description="No certification records found."

                />

            )}


            {/* =====================================================
                Pagination
            ===================================================== */}

            <Pagination

                currentPage={page}

                totalPages={totalPages}

                totalRecords={
                    dashboard?.total ||
                    certifications.length
                }

                perPage={10}

                label="Certifications"

                onPageChange={
                    setPage
                }

            />

        </div>

    );
}


// =====================================================
// Stat
// =====================================================

function Stat({
    label,
    value,
    green = false,
    warning = false,
}) {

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

            <p
                className={`
                    mt-2
                    text-2xl
                    font-bold
                    ${
                        green
                            ? "text-emerald-600"
                            : warning
                            ? "text-amber-600"
                            : "text-slate-900"
                    }
                `}
            >
                {value}
            </p>

        </div>

    );
}