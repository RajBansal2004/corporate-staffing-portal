"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";
import LoaderTable from "../../components/admin/common/LoaderTable";
import Pagination from "../../components/admin/common/Pagination";

import IndustrySearch from "../../components/admin/industries/IndustrySearch";
import IndustryTable from "../../components/admin/industries/IndustryTable";

import {
    getIndustries,
    getIndustryDashboard,
    deleteIndustry,
} from "../../services/industry.service";


export default function IndustriesPage() {

    const router = useRouter();


    // =====================================================
    // STATES
    // =====================================================

    const [loading, setLoading] =
        useState(true);

    const [industries, setIndustries] =
        useState([]);

    const [dashboard, setDashboard] =
        useState(null);

    const [search, setSearch] =
        useState("");

    const [status, setStatus] =
        useState("");

    const [deletingId, setDeletingId] =
        useState(null);


    // =====================================================
    // PAGINATION
    // =====================================================

    const [pagination, setPagination] =
        useState({

            page: 1,

            limit: 10,

            total: 0,

            totalPages: 1,

        });


    // =====================================================
    // LOAD DASHBOARD
    // =====================================================

    const loadDashboard = async () => {

        try {

            const response =
                await getIndustryDashboard();


            setDashboard(
                response?.data || null
            );


        } catch (error) {

            console.error(
                "Industry dashboard error:",
                error
            );

        }

    };


    // =====================================================
    // LOAD INDUSTRIES
    // =====================================================

    async function loadIndustries(
        page = 1
    ) {

        try {

            setLoading(true);


            const res =
                await getIndustries(
                    page,
                    10,
                    {
                        search,
                        status,
                    }
                );


            console.log(
                "INDUSTRIES RESPONSE:",
                res
            );


            // =================================================
            // DATA
            // =================================================

            setIndustries(
                res?.data || []
            );


            // =================================================
            // TOTAL
            // =================================================

            const total =
                res?.pagination?.total ||
                res?.total ||
                res?.count ||
                0;


            // =================================================
            // TOTAL PAGES
            // =================================================

            const totalPages =
                res?.pagination?.totalPages ||
                res?.totalPages ||
                Math.ceil(
                    total / 10
                ) ||
                1;


            // =================================================
            // PAGINATION STATE
            // =================================================

            setPagination({

                page:
                    res?.pagination?.page ||
                    res?.page ||
                    page ||
                    1,

                limit:
                    res?.pagination?.limit ||
                    res?.limit ||
                    10,

                total,

                totalPages,

            });


        } catch (error) {

            console.error(
                "Industries error:",
                error
            );


            toast.error(

                error?.response?.data?.message ||

                "Unable to load industries."

            );


        } finally {

            setLoading(false);

        }

    }


    // =====================================================
    // INITIAL LOAD
    // =====================================================

    useEffect(() => {

        loadDashboard();

        loadIndustries(1);

    }, []);


    // =====================================================
    // SEARCH / STATUS CHANGE
    // =====================================================

    useEffect(() => {

        /*
         * Don't run this on initial render
         * because initial load is already handled above.
         */

        if (
            pagination.page === 1
        ) {

            loadIndustries(1);

        }

    }, [
        search,
        status,
    ]);


    // =====================================================
    // DELETE INDUSTRY
    // =====================================================

    const handleDelete = async (
        id
    ) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this industry?"
            );


        if (!confirmed) {

            return;

        }


        try {

            setDeletingId(id);


            await deleteIndustry(id);


            toast.success(
                "Industry deleted successfully."
            );


            // Reload dashboard

            await loadDashboard();


            // Reload current page

            const currentPage =
                pagination.page;


            const res =
                await getIndustries(
                    currentPage,
                    pagination.limit,
                    {
                        search,
                        status,
                    }
                );


            const data =
                res?.data || [];


            /*
             * If current page became empty
             * and we are not on first page,
             * move to previous page.
             */

            if (
                data.length === 0 &&
                currentPage > 1
            ) {

                loadIndustries(
                    currentPage - 1
                );

                return;

            }


            setIndustries(
                data
            );


            // =================================================
            // UPDATE PAGINATION
            // =================================================

            const total =
                res?.pagination?.total ||
                res?.total ||
                res?.count ||
                0;


            const totalPages =
                res?.pagination?.totalPages ||
                res?.totalPages ||
                Math.ceil(
                    total /
                    pagination.limit
                ) ||
                1;


            setPagination({

                page:
                    res?.pagination?.page ||
                    res?.page ||
                    currentPage,

                limit:
                    res?.pagination?.limit ||
                    pagination.limit,

                total,

                totalPages,

            });


        } catch (error) {

            console.error(
                "Delete industry error:",
                error
            );


            toast.error(

                error?.response?.data?.message ||

                "Unable to delete industry."

            );


        } finally {

            setDeletingId(null);

        }

    };


    // =====================================================
    // VIEW
    // =====================================================

    const handleView = (
        industry
    ) => {

        router.push(
            `/admin/industries/${industry._id}`
        );

    };


    // =====================================================
    // EDIT
    // =====================================================

    const handleEdit = (
        industry
    ) => {

        router.push(
            `/admin/industries/${industry._id}/edit`
        );

    };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="space-y-6">


            {/* =================================================
                HEADER
            ================================================= */}

            <PageHeader

                title="Industry Management"

                description="
                    Manage industries served by your organization.
                "

                breadcrumb={[

                    {
                        label: "Dashboard",

                        href:
                            "/admin/dashboard",
                    },

                    {
                        label: "Industries",
                    },

                ]}

                buttonText="Add Industry"

                buttonLink="/admin/industries/create"

            />


            {/* =================================================
                SEARCH
            ================================================= */}

            <div
                className="
                    rounded-3xl
                    border
                    border-slate-200/70
                    bg-white
                    p-5
                    shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                "
            >

                <IndustrySearch

                    value={search}

                    status={status}

                    onChange={(value) => {

                        setSearch(value);

                        setPagination(
                            (prev) => ({
                                ...prev,
                                page: 1,
                            })
                        );

                    }}

                    onStatusChange={(value) => {

                        setStatus(value);

                        setPagination(
                            (prev) => ({
                                ...prev,
                                page: 1,
                            })
                        );

                    }}

                />

            </div>


            {/* =================================================
                LOADING
            ================================================= */}

            {loading && (

                <LoaderTable />

            )}


            {/* =================================================
                EMPTY
            ================================================= */}

            {!loading &&
                industries.length === 0 && (

                    <EmptyState

                        title="No Industries"

                        description={
                            search || status
                                ? "No industries match your current filters."
                                : "No industries have been added yet."
                        }

                    />

                )}


            {/* =================================================
                TABLE
            ================================================= */}

            {!loading &&
                industries.length > 0 && (

                    <IndustryTable

                        industries={
                            industries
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

                        deletingId={
                            deletingId
                        }

                    />

                )}


            {/* =================================================
                PAGINATION
            ================================================= */}

            {!loading &&
                industries.length > 0 && (

                    <Pagination

                        currentPage={
                            pagination.page
                        }

                        totalPages={
                            pagination.totalPages
                        }

                        totalRecords={
                            pagination.total
                        }

                        perPage={
                            pagination.limit
                        }

                        onPageChange={(
                            page
                        ) => {

                            loadIndustries(
                                page
                            );

                            window.scrollTo({
                                top: 0,
                                behavior:
                                    "smooth",
                            });

                        }}

                        label="Industries"

                    />

                )}

        </div>

    );

}