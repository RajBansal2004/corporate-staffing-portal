"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";
import DepartmentSearch from "../../components/admin/departments/DepartmentSearch";
import DepartmentTable from "../../components/admin/departments/DepartmentTable";
import DepartmentModal from "../../components/admin/departments/DepartmentModal";
import Pagination from "../../components/admin/common/Pagination";

import {
    getDepartments,
    updateDepartment,
    deleteDepartment,
} from "../../services/department.service";


const PER_PAGE = 10;


export default function DepartmentPage() {

    // =====================================================
    // STATE
    // =====================================================

    const [
        departments,
        setDepartments
    ] = useState([]);


    const [
        open,
        setOpen
    ] = useState(false);


    const [
        selected,
        setSelected
    ] = useState(null);


    const [
        search,
        setSearch
    ] = useState("");


    const [
        status,
        setStatus
    ] = useState("");


    const [
        page,
        setPage
    ] = useState(1);


    const [
        totalRecords,
        setTotalRecords
    ] = useState(0);


    const [
        totalPages,
        setTotalPages
    ] = useState(1);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        saving,
        setSaving
    ] = useState(false);


    const [
        deletingId,
        setDeletingId
    ] = useState(null);


    // =====================================================
    // LOAD DEPARTMENTS
    // =====================================================

    const loadDepartments = useCallback(
        async () => {

            try {

                setLoading(true);


                const response =
                    await getDepartments(
                        page,
                        PER_PAGE,
                        {
                            search,
                            status,
                        }
                    );


                setDepartments(
                    Array.isArray(
                        response?.data
                    )
                        ? response.data
                        : []
                );


                setTotalRecords(
                    Number(
                        response?.total || 0
                    )
                );


                setTotalPages(
                    Math.max(
                        Number(
                            response?.totalPages || 1
                        ),
                        1
                    )
                );


            } catch (error) {

                console.error(
                    "LOAD DEPARTMENTS ERROR:",
                    error
                );


                setDepartments([]);

                setTotalRecords(0);

                setTotalPages(1);


                toast.error(
                    error?.response?.data?.message ||
                    "Unable to load departments."
                );

            } finally {

                setLoading(false);

            }

        },
        [
            page,
            search,
            status,
        ]
    );


    // =====================================================
    // INITIAL / FILTER / PAGE LOAD
    // =====================================================

    useEffect(() => {

        loadDepartments();

    }, [
        loadDepartments,
    ]);


    // =====================================================
    // SEARCH
    // =====================================================

    const handleSearchChange = (
        value
    ) => {

        setSearch(value);

        setPage(1);

    };


    // =====================================================
    // STATUS FILTER
    // =====================================================

    const handleStatusChange = (
        value
    ) => {

        setStatus(value);

        setPage(1);

    };


    // =====================================================
    // VIEW
    // =====================================================

    const handleView = (
        department
    ) => {

        setSelected(
            department
        );

        setOpen(true);

    };


    // =====================================================
    // EDIT
    // =====================================================

    const handleEdit = (
        department
    ) => {

        setSelected(
            department
        );

        setOpen(true);

    };


    // =====================================================
    // UPDATE
    // =====================================================

    const handleUpdate = async (
        data
    ) => {

        if (!selected?._id) {

            toast.error(
                "Invalid department."
            );

            return;

        }


        try {

            setSaving(true);


            await updateDepartment(
                selected._id,
                data
            );


            toast.success(
                "Department updated successfully."
            );


            setOpen(false);

            setSelected(null);


            await loadDepartments();


        } catch (error) {

            console.error(
                "UPDATE DEPARTMENT ERROR:",
                error
            );


            toast.error(
                error?.response?.data?.message ||
                "Unable to update department."
            );

        } finally {

            setSaving(false);

        }

    };


    // =====================================================
    // DELETE
    // =====================================================

    const handleDelete = async (
        id
    ) => {

        if (!id) {

            toast.error(
                "Invalid department."
            );

            return;

        }


        const confirmed =
            window.confirm(
                "Are you sure you want to delete this department?"
            );


        if (!confirmed) {
            return;
        }


        try {

            setDeletingId(id);


            await deleteDepartment(
                id
            );


            toast.success(
                "Department deleted successfully."
            );


            /*
             * Agar current page par sirf
             * last record tha to previous page
             * par move kar denge.
             */

            if (
                departments.length === 1 &&
                page > 1
            ) {

                setPage(
                    (currentPage) =>
                        currentPage - 1
                );

            } else {

                await loadDepartments();

            }


        } catch (error) {

            console.error(
                "DELETE DEPARTMENT ERROR:",
                error
            );


            toast.error(
                error?.response?.data?.message ||
                "Unable to delete department."
            );

        } finally {

            setDeletingId(null);

        }

    };


    // =====================================================
    // CLOSE MODAL
    // =====================================================

    const handleCloseModal = () => {

        if (saving) {
            return;
        }


        setOpen(false);

        setSelected(null);

    };


    // =====================================================
    // PAGE CHANGE
    // =====================================================

    const handlePageChange = (
        nextPage
    ) => {

        if (
            nextPage < 1 ||
            nextPage > totalPages ||
            nextPage === page
        ) {
            return;
        }


        setPage(nextPage);


        /*
         * Browser ko list ke top par
         * le aana useful hai.
         */

        if (
            typeof window !== "undefined"
        ) {

            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });

        }

    };


    // =====================================================
    // LOADING STATE
    // =====================================================

    const showInitialLoader =
        loading &&
        departments.length === 0;


    return (

        <div className="space-y-6">

            {/* =====================================================
                HEADER
            ===================================================== */}

            <PageHeader

                title="Department Management"

                description="
                    Manage company departments, organizational units and locations.
                "

                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },

                    {
                        label: "Departments",
                    },
                ]}

                buttonText="Add Department"

                buttonLink="/admin/departments/create"

            />


            {/* =====================================================
                SEARCH / FILTER
            ===================================================== */}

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

                <DepartmentSearch

                    value={search}

                    status={status}

                    onChange={
                        handleSearchChange
                    }

                    onStatusChange={
                        handleStatusChange
                    }

                />

            </div>


            {/* =====================================================
                CONTENT
            ===================================================== */}

            {showInitialLoader ? (

                <div
                    className="
                        flex
                        min-h-[360px]
                        items-center
                        justify-center
                        rounded-2xl
                        border
                        border-slate-200/80
                        bg-white
                    "
                >

                    <div
                        className="
                            flex
                            items-center
                            gap-2.5
                            text-sm
                            font-medium
                            text-slate-500
                        "
                    >

                        <Loader2
                            size={19}
                            className="
                                animate-spin
                                text-[#0D3B8E]
                            "
                        />

                        Loading departments...

                    </div>

                </div>

            ) : departments.length > 0 ? (

                <>

                    {/* =================================================
                        TABLE
                    ================================================= */}

                    <DepartmentTable

                        departments={
                            departments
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


                    {/* =================================================
                        PAGINATION
                    ================================================= */}

                    {totalRecords > 0 && (

                        <Pagination

                            currentPage={
                                page
                            }

                            totalPages={
                                totalPages
                            }

                            totalRecords={
                                totalRecords
                            }

                            perPage={
                                PER_PAGE
                            }

                            label="Departments"

                            onPageChange={
                                handlePageChange
                            }

                        />

                    )}

                </>

            ) : (

                <EmptyState

                    title={
                        search || status
                            ? "No Departments Found"
                            : "No Departments"
                    }

                    description={
                        search || status
                            ? "No department matches your current search or filter."
                            : "No departments have been added yet."
                    }

                />

            )}


            {/* =====================================================
                EDIT MODAL
            ===================================================== */}

            <DepartmentModal

                open={
                    open
                }

                defaultValues={
                    selected
                }

                title={
                    selected
                        ? "Update Department"
                        : "Add Department"
                }

                loading={
                    saving
                }

                onClose={
                    handleCloseModal
                }

                onSubmit={
                    handleUpdate
                }

            />

        </div>

    );
}