"use client";

import {
    useState,
    useEffect,
    useCallback,
} from "react";

import { toast } from "sonner";

import {
    getEmployees,
    deleteEmployee,
} from "../services/employee.service";

import {
    getDepartments,
} from "../services/department.service";

import {
    getBranches,
} from "../services/branch.service";


export default function useEmployees() {

    // =====================================================
    // EMPLOYEES
    // =====================================================

    const [
        employees,
        setEmployees
    ] = useState([]);

    const [
        loading,
        setLoading
    ] = useState(false);


    // =====================================================
    // PAGINATION
    // =====================================================

    const [
        page,
        setPage
    ] = useState(1);

    const [
        limit
    ] = useState(10);

    const [
        total,
        setTotal
    ] = useState(0);

    const [
        totalPages,
        setTotalPages
    ] = useState(1);


    // =====================================================
    // FILTERS
    // =====================================================

    const [
        keyword,
        setKeywordState
    ] = useState("");

    const [
        department,
        setDepartmentState
    ] = useState("");

    const [
        branch,
        setBranchState
    ] = useState("");

    const [
        status,
        setStatusState
    ] = useState("");

    const [
        employeeType,
        setEmployeeTypeState
    ] = useState("");


    // =====================================================
    // DEPARTMENTS
    // =====================================================

    const [
        departments,
        setDepartments
    ] = useState([]);

    const [
        departmentsLoading,
        setDepartmentsLoading
    ] = useState(false);


    // =====================================================
    // BRANCHES
    // =====================================================

    const [
        branches,
        setBranches
    ] = useState([]);

    const [
        branchesLoading,
        setBranchesLoading
    ] = useState(false);


    // =====================================================
    // FETCH DEPARTMENTS
    // =====================================================

    const fetchDepartments =
        useCallback(async () => {

            try {

                setDepartmentsLoading(true);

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
                    "FETCH DEPARTMENTS ERROR:",
                    error
                );

                setDepartments([]);

                toast.error(
                    error?.response?.data?.message ||
                    "Unable to fetch departments."
                );

            } finally {

                setDepartmentsLoading(false);

            }

        }, []);


    // =====================================================
    // FETCH BRANCHES
    // =====================================================

    const fetchBranches =
        useCallback(async () => {

            try {

                setBranchesLoading(true);


                const response =
                    await getBranches(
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


                setBranches(data);

            } catch (error) {

                console.error(
                    "FETCH BRANCHES ERROR:",
                    error
                );

                setBranches([]);

                toast.error(
                    error?.response?.data?.message ||
                    "Unable to fetch branches."
                );

            } finally {

                setBranchesLoading(false);

            }

        }, []);


    // =====================================================
    // FETCH EMPLOYEES
    // =====================================================

    const fetchEmployees =
        useCallback(async () => {

            try {

                setLoading(true);


                const response =
                    await getEmployees(
                        page,
                        limit,
                        {
                            keyword:
                                keyword.trim(),

                            department,

                            branch,

                            status,

                            employeeType,
                        }
                    );


                console.log(
                    "EMPLOYEES RESPONSE:",
                    response
                );


                setEmployees(
                    Array.isArray(
                        response?.data
                    )
                        ? response.data
                        : []
                );


                setTotal(
                    Number(
                        response?.total || 0
                    )
                );


                setTotalPages(
                    Number(
                        response?.totalPages || 1
                    )
                );

            } catch (error) {

                console.error(
                    "FETCH EMPLOYEES ERROR:",
                    error
                );


                setEmployees([]);

                setTotal(0);

                setTotalPages(1);


                toast.error(
                    error?.response?.data?.message ||
                    "Unable to fetch employees."
                );

            } finally {

                setLoading(false);

            }

        }, [

            page,

            limit,

            keyword,

            department,

            branch,

            status,

            employeeType,

        ]);


    // =====================================================
    // DELETE EMPLOYEE
    // =====================================================

    const removeEmployee =
        useCallback(
            async (id) => {

                if (!id) {
                    return;
                }


                try {

                    const response =
                        await deleteEmployee(id);


                    toast.success(
                        response?.message ||
                        "Employee deleted successfully."
                    );


                    /*
                     * Agar current page par
                     * sirf ek employee tha,
                     * to previous page par jayenge.
                     */

                    if (
                        employees.length === 1 &&
                        page > 1
                    ) {

                        setPage(
                            (previous) =>
                                previous - 1
                        );

                    } else {

                        await fetchEmployees();

                    }

                } catch (error) {

                    console.error(
                        "DELETE EMPLOYEE ERROR:",
                        error
                    );


                    toast.error(
                        error?.response?.data?.message ||
                        "Delete failed."
                    );

                }

            },
            [
                employees.length,
                page,
                fetchEmployees,
            ]
        );


    // =====================================================
    // FILTER SETTERS
    // =====================================================

    const setKeyword =
        useCallback((value) => {

            setKeywordState(value);

            setPage(1);

        }, []);


    const setDepartment =
        useCallback((value) => {

            setDepartmentState(value);

            setPage(1);

        }, []);


    const setBranch =
        useCallback((value) => {

            setBranchState(value);

            setPage(1);

        }, []);


    const setStatus =
        useCallback((value) => {

            setStatusState(value);

            setPage(1);

        }, []);


    const setEmployeeType =
        useCallback((value) => {

            setEmployeeTypeState(value);

            setPage(1);

        }, []);


    // =====================================================
    // LOAD FILTER DATA
    // =====================================================

    useEffect(() => {

        fetchDepartments();

        fetchBranches();

    }, [
        fetchDepartments,
        fetchBranches,
    ]);


    // =====================================================
    // LOAD EMPLOYEES
    // =====================================================

    useEffect(() => {

        fetchEmployees();

    }, [
        fetchEmployees,
    ]);


    // =====================================================
    // RETURN
    // =====================================================

    return {

        // Employees

        employees,

        loading,


        // Pagination

        page,

        limit,

        total,

        totalPages,


        // Filters

        keyword,

        department,

        branch,

        status,

        employeeType,


        // Filter setters

        setKeyword,

        setDepartment,

        setBranch,

        setStatus,

        setEmployeeType,

        setPage,


        // Departments

        departments,

        departmentsLoading,

        fetchDepartments,


        // Branches

        branches,

        branchesLoading,

        fetchBranches,


        // Employee actions

        fetchEmployees,

        removeEmployee,

    };

}