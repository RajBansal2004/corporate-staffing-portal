"use client";

import { useEffect, useState } from "react";
import {
    Search,
    ChevronDown,
    Loader2,
} from "lucide-react";
import { toast } from "sonner";

import {
    getDepartments,
} from "../../services/department.service";


// =====================================================
// EMPLOYEE FILTERS
// =====================================================

export default function EmployeeFilters({

    search = "",

    department = "",

    branch = "",

    status = "",

    onSearchChange = () => {},

    onDepartmentChange = () => {},

    onBranchChange = () => {},

    onStatusChange = () => {},

}) {

    // =====================================================
    // STATE
    // =====================================================

    const [
        departments,
        setDepartments
    ] = useState([]);


    const [
        branches,
        setBranches
    ] = useState([]);


    const [
        loadingDepartments,
        setLoadingDepartments
    ] = useState(true);


    const [
        loadingBranches,
        setLoadingBranches
    ] = useState(false);


    // =====================================================
    // LOAD DEPARTMENTS
    // =====================================================

    useEffect(() => {

        const loadDepartments = async () => {

            try {

                setLoadingDepartments(true);


                const response =
                    await getDepartments(
                        1,
                        1000,
                        {
                            status: "Active",
                        }
                    );


                const data =
                    Array.isArray(
                        response?.data
                    )
                        ? response.data
                        : [];


                setDepartments(data);

            } catch (error) {

                console.error(
                    "LOAD DEPARTMENTS ERROR:",
                    error
                );


                setDepartments([]);


                toast.error(
                    error?.response?.data?.message ||
                    "Unable to load departments."
                );

            } finally {

                setLoadingDepartments(false);

            }

        };


        loadDepartments();

    }, []);


    // =====================================================
    // LOAD BRANCHES
    // =====================================================

    useEffect(() => {

        const loadBranches = async () => {

            try {

                setLoadingBranches(true);


                /*
                 * IMPORTANT:
                 *
                 * Yahan apne actual branch service ka
                 * function use karo.
                 *
                 * Example:
                 * getBranches()
                 *
                 * Agar branch API abhi nahi bani hai,
                 * to neeche empty array rahega.
                 */

                /*
                const response =
                    await getBranches({
                        status: "Active",
                    });

                const data =
                    Array.isArray(response?.data)
                        ? response.data
                        : [];

                setBranches(data);
                */


                // Abhi branch API connect nahi hai
                setBranches([]);

            } catch (error) {

                console.error(
                    "LOAD BRANCHES ERROR:",
                    error
                );


                setBranches([]);

            } finally {

                setLoadingBranches(false);

            }

        };


        loadBranches();

    }, []);


    // =====================================================
    // DEPARTMENT NAME
    // =====================================================

    const getDepartmentName = (
        department
    ) => {

        return (
            department?.departmentName ||
            department?.name ||
            "-"
        );

    };


    // =====================================================
    // BRANCH NAME
    // =====================================================

    const getBranchName = (
        branch
    ) => {

        return (
            branch?.branchName ||
            branch?.name ||
            branch?.location ||
            "-"
        );

    };


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="bg-white">

            <div
                className="
                    grid
                    grid-cols-1
                    gap-2
                    md:grid-cols-2
                    lg:grid-cols-4
                "
            >

                {/* =================================================
                    DEPARTMENT
                ================================================= */}

                <div className="relative">

                    <select
                        value={department}
                        onChange={(event) =>
                            onDepartmentChange(
                                event.target.value
                            )
                        }
                        disabled={
                            loadingDepartments
                        }
                        className="
                            h-12
                            w-full
                            appearance-none
                            rounded-xl
                            border
                            border-[#E5EAF3]
                            bg-[#FCFDFF]
                            px-4
                            pr-10
                            text-[15px]
                            text-[#344054]
                            outline-none
                            transition-all
                            duration-200
                            hover:border-[#2563EB]
                            focus:border-[#2563EB]
                            focus:ring-4
                            focus:ring-[#2563EB]/10
                            disabled:cursor-not-allowed
                            disabled:opacity-60
                        "
                    >

                        <option value="">
                            {loadingDepartments
                                ? "Loading Departments..."
                                : "All Departments"
                            }
                        </option>


                        {departments.map(
                            (item) => (

                                <option
                                    key={
                                        item._id
                                    }
                                    value={
                                        item._id
                                    }
                                >
                                    {getDepartmentName(
                                        item
                                    )}
                                </option>

                            )
                        )}

                    </select>


                    {loadingDepartments ? (

                        <Loader2
                            size={17}
                            className="
                                absolute
                                right-4
                                top-1/2
                                -translate-y-1/2
                                animate-spin
                                text-slate-400
                            "
                        />

                    ) : (

                        <ChevronDown
                            size={18}
                            className="
                                pointer-events-none
                                absolute
                                right-4
                                top-1/2
                                -translate-y-1/2
                                text-slate-400
                            "
                        />

                    )}

                </div>


                {/* =================================================
                    BRANCH / LOCATION
                ================================================= */}

                <div className="relative">

                    <select
                        value={branch}
                        onChange={(event) =>
                            onBranchChange(
                                event.target.value
                            )
                        }
                        disabled={
                            loadingBranches
                        }
                        className="
                            h-12
                            w-full
                            appearance-none
                            rounded-xl
                            border
                            border-[#E5EAF3]
                            bg-[#FCFDFF]
                            px-4
                            pr-10
                            text-[15px]
                            text-[#344054]
                            outline-none
                            transition-all
                            duration-200
                            hover:border-[#2563EB]
                            focus:border-[#2563EB]
                            focus:ring-4
                            focus:ring-[#2563EB]/10
                            disabled:cursor-not-allowed
                            disabled:opacity-60
                        "
                    >

                        <option value="">
                            {loadingBranches
                                ? "Loading Branches..."
                                : "All Branches"
                            }
                        </option>


                        {branches.map(
                            (item) => (

                                <option
                                    key={
                                        item._id
                                    }
                                    value={
                                        item._id
                                    }
                                >
                                    {getBranchName(
                                        item
                                    )}
                                </option>

                            )
                        )}

                    </select>


                    {loadingBranches ? (

                        <Loader2
                            size={17}
                            className="
                                absolute
                                right-4
                                top-1/2
                                -translate-y-1/2
                                animate-spin
                                text-slate-400
                            "
                        />

                    ) : (

                        <ChevronDown
                            size={18}
                            className="
                                pointer-events-none
                                absolute
                                right-4
                                top-1/2
                                -translate-y-1/2
                                text-slate-400
                            "
                        />

                    )}

                </div>


                {/* =================================================
                    STATUS
                ================================================= */}

                <div className="relative">

                    <select
                        value={status}
                        onChange={(event) =>
                            onStatusChange(
                                event.target.value
                            )
                        }
                        className="
                            h-12
                            w-full
                            appearance-none
                            rounded-xl
                            border
                            border-[#E5EAF3]
                            bg-[#FCFDFF]
                            px-4
                            pr-10
                            text-[15px]
                            text-[#344054]
                            outline-none
                            transition-all
                            duration-200
                            hover:border-[#2563EB]
                            focus:border-[#2563EB]
                            focus:ring-4
                            focus:ring-[#2563EB]/10
                        "
                    >

                        <option value="">
                            All Status
                        </option>

                        <option value="Active">
                            Active
                        </option>

                        <option value="Inactive">
                            Inactive
                        </option>

                    </select>


                    <ChevronDown
                        size={18}
                        className="
                            pointer-events-none
                            absolute
                            right-4
                            top-1/2
                            -translate-y-1/2
                            text-slate-400
                        "
                    />

                </div>


                {/* =================================================
                    SEARCH
                ================================================= */}

                <div className="relative">

                    <Search
                        size={18}
                        className="
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-slate-400
                        "
                    />


                    <input
                        type="text"
                        value={search}
                        onChange={(event) =>
                            onSearchChange(
                                event.target.value
                            )
                        }
                        placeholder="Search employee..."
                        className="
                            h-12
                            w-full
                            rounded-xl
                            border
                            border-[#E5EAF3]
                            bg-[#FCFDFF]
                            pl-11
                            pr-4
                            text-[15px]
                            text-[#344054]
                            placeholder:text-slate-400
                            outline-none
                            transition-all
                            duration-200
                            hover:border-[#2563EB]
                            focus:border-[#2563EB]
                            focus:ring-4
                            focus:ring-[#2563EB]/10
                        "
                    />

                </div>

            </div>

        </div>

    );

}