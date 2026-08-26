"use client";

import PageHeader from "../../components/admin/common/PageHeader";
import DataFilters from "../../components/admin/common/DataFilters";
import EmployeeTable from "../../components/admin/employees/EmployeeTable";

import useEmployees from "../../hooks/useEmployees";


export default function EmployeesPage() {

    const {

        employees,

        loading,

        page,

        limit,

        total,

        totalPages,

        keyword,

        department,

        branch,

        status,

        departments = [],

        branches = [],

        departmentsLoading = false,

        branchesLoading = false,

        setKeyword,

        setDepartment,

        setBranch,

        setStatus,

        setPage,

        removeEmployee,

    } = useEmployees();


    // =====================================================
    // DEPARTMENT OPTIONS
    // =====================================================

    const departmentOptions =
        departments.map((item) => ({

            label:
                item.departmentName ||
                item.name ||
                "-",

            value:
                item._id,

        }));


    // =====================================================
    // BRANCH OPTIONS
    // =====================================================

    const branchOptions =
        branches.map((item) => ({

            label:
                item.branchName ||
                item.name ||
                item.location ||
                "-",

            value:
                item._id,

        }));


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="space-y-6">

            {/* =================================================
                PAGE HEADER
            ================================================= */}

            <PageHeader

                title="Employees"

                description="
                    Manage employees, departments, branches and employee status.
                "

                breadcrumb={[

                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },

                    {
                        label: "Employees",
                    },

                ]}

                buttonText="Add Employee"

                buttonLink="/admin/employees/create"

            />


            {/* =================================================
                FILTERS
            ================================================= */}

            <DataFilters

                searchPlaceholder="Search Employee..."

                searchValue={
                    keyword
                }

                onSearch={(
                    value
                ) => {

                    setKeyword(value);

                    /*
                     * Search change hone par
                     * first page par jana chahiye.
                     */

                    setPage(1);

                }}

                filters={[

                    // =========================================
                    // DEPARTMENT
                    // =========================================

                    {

                        key: "department",

                        placeholder:
                            "All Departments",

                        value:
                            department,

                        loading:
                            departmentsLoading,

                        loadingLabel:
                            "Departments",

                        options:
                            departmentOptions,

                        onChange: (
                            value
                        ) => {

                            setDepartment(
                                value
                            );

                            setPage(1);

                        },

                    },


                    // =========================================
                    // BRANCH
                    // =========================================

                    {

                        key: "branch",

                        placeholder:
                            "All Branches",

                        value:
                            branch,

                        loading:
                            branchesLoading,

                        loadingLabel:
                            "Branches",

                        options:
                            branchOptions,

                        onChange: (
                            value
                        ) => {

                            setBranch(
                                value
                            );

                            setPage(1);

                        },

                    },


                    // =========================================
                    // STATUS
                    // =========================================

                    {

                        key: "status",

                        placeholder:
                            "All Status",

                        value:
                            status,

                        options: [

                            {
                                label: "Active",
                                value: "Active",
                            },

                            {
                                label: "Inactive",
                                value: "Inactive",
                            },

                        ],

                        onChange: (
                            value
                        ) => {

                            setStatus(
                                value
                            );

                            setPage(1);

                        },

                    },

                ]}

            />


            {/* =================================================
                EMPLOYEE TABLE
            ================================================= */}

            <EmployeeTable

                employees={
                    employees
                }

                loading={
                    loading
                }

                page={
                    page
                }

                limit={
                    limit
                }

                total={
                    total
                }

                totalPages={
                    totalPages
                }

                onPageChange={
                    setPage
                }

                onDelete={
                    removeEmployee
                }

            />

        </div>

    );

}