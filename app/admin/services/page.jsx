"use client";

import {
    useEffect,
    useState,
} from "react";

import { toast } from "sonner";

import PageHeader
    from "../../components/admin/common/PageHeader";

import EmptyState
    from "../../components/admin/common/EmptyState";

import Pagination
    from "../../components/admin/common/Pagination";

import ServiceSearch
    from "../../components/admin/services/ServiceSearch";

import ServiceTable
    from "../../components/admin/services/ServiceTable";

import {
    getServices,
    getServiceDashboard,
    deleteService,
} from "../../services/service.service";


export default function ServicesPage() {

    const [services, setServices] =
        useState([]);

    const [dashboard, setDashboard] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const [search, setSearch] =
        useState("");

    const [status, setStatus] =
        useState("");

    const [page, setPage] =
        useState(1);

    const [totalPages, setTotalPages] =
        useState(1);


    // =====================================================
    // Dashboard
    // =====================================================

    async function loadDashboard() {

        try {

            const res =
                await getServiceDashboard();

            setDashboard(res.data);

        } catch {

            toast.error(
                "Unable to load service dashboard."
            );

        }

    }


    // =====================================================
    // Services
    // =====================================================

    async function loadServices() {

        try {

            setLoading(true);

            const res =
                await getServices(

                    page,

                    10,

                    {
                        search,
                        status,
                    }

                );


            setServices(
                res.data || []
            );


            setTotalPages(
                res.totalPages || 1
            );

        } catch {

            toast.error(
                "Unable to load services."
            );

        } finally {

            setLoading(false);

        }

    }


    // =====================================================
    // Initial
    // =====================================================

    useEffect(() => {

        loadDashboard();

    }, []);


    useEffect(() => {

        loadServices();

    }, [

        page,
        search,
        status,

    ]);


    // =====================================================
    // Delete
    // =====================================================

    async function handleDelete(id) {

        if (
            !window.confirm(
                "Are you sure you want to delete this service?"
            )
        ) {

            return;

        }


        try {

            await deleteService(id);

            toast.success(
                "Service Deleted"
            );


            loadServices();

            loadDashboard();

        } catch (err) {

            toast.error(

                err.response?.data?.message ||
                "Unable to delete service."

            );

        }

    }


    return (

        <div className="space-y-6">


            {/* Header */}

            <PageHeader

                title="Service Management"

                description="Manage company services."

                breadcrumb={[

                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },

                    {
                        label: "Services",
                    },

                ]}

                buttonText="Add Service"

                buttonLink="/admin/services/create"

            />


            {/* Search */}

            <div className="
            rounded-3xl
            border
            border-slate-200/70
            bg-white
            p-5
            shadow-[0_2px_16px_rgba(15,23,42,0.04)]
            ">

                <ServiceSearch

                    value={search}

                    status={status}

                    onChange={(value) => {

                        setSearch(value);

                        setPage(1);

                    }}

                    onStatusChange={(value) => {

                        setStatus(value);

                        setPage(1);

                    }}

                />

            </div>


            {/* Table */}

            {loading ? (

                <div className="
                rounded-xl
                bg-white
                p-10
                text-center
                text-sm
                text-slate-500
                ">

                    Loading services...

                </div>

            ) : services.length ? (

                <ServiceTable

                    services={services}

                    onView={(row) => {

                        console.log(
                            "Service:",
                            row
                        );

                    }}

                    onEdit={(row) => {

                        window.location.href =
                            `/admin/services/${row._id}/edit`;

                    }}

                    onDelete={handleDelete}

                />

            ) : (

                <EmptyState

                    title="No Services"

                    description="No services found."

                />

            )}


            {/* Pagination */}

            <Pagination

                currentPage={page}

                totalPages={totalPages}

                totalRecords={
                    dashboard?.total ||
                    services.length
                }

                perPage={10}

                label="Services"

                onPageChange={setPage}

            />

        </div>

    );

}