"use client";

import { useCallback, useEffect, useState } from "react";

import payrollService from "../services/payroll.service";

export default function usePayroll() {

    const [payrolls, setPayrolls] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [pagination, setPagination] = useState({

        page: 1,

        totalPages: 1,

        total: 0,

        limit: 10

    });

    const [filters, setFilters] = useState({

        search: "",

        employee: "",

        client: "",

        site: "",

        month: "",

        year: "",

        paymentStatus: ""

    });

    const [sortBy, setSortBy] = useState("createdAt");

    const [sortOrder, setSortOrder] = useState("desc");
    const loadPayrolls = useCallback(async (

        page = pagination.page,

        customFilters = filters

    ) => {

        try {

            setLoading(true);

            setError("");

            const response = await payrollService.getPayrolls({

                page,

                limit: pagination.limit,

                sortBy,

                sortOrder,

                ...customFilters

            });

            setPayrolls(response.data || []);

            setPagination({

                page: response.page,

                totalPages: response.totalPages,

                total: response.total,

                limit: pagination.limit

            });

        }

        catch (err) {

            setError(

                err.response?.data?.message ||

                err.message ||

                "Failed to load payrolls"

            );

        }

        finally {

            setLoading(false);

        }

    }, [

        pagination.page,

        pagination.limit,

        filters,

        sortBy,

        sortOrder

    ]);


    useEffect(() => {

        loadPayrolls();

    }, [loadPayrolls]);


    const changePage = (page) => {

        loadPayrolls(page);

    };


    const updateFilters = (name, value) => {

        setFilters(prev => ({

            ...prev,

            [name]: value

        }));

    };

    const applyFilters = () => {

        loadPayrolls(1, filters);

    };

    const resetFilters = () => {

        const reset = {

            search: "",

            employee: "",

            client: "",

            site: "",

            month: "",

            year: "",

            paymentStatus: ""

        };

        setFilters(reset);

        loadPayrolls(1, reset);

    };

    const handleSort = (column) => {

        const order =

            sortBy === column &&

            sortOrder === "asc"

                ? "desc"

                : "asc";

        setSortBy(column);

        setSortOrder(order);

    };

    const approvePayroll = async (id) => {

        await payrollService.approvePayroll(id);

        await loadPayrolls();

    };

    const markPaid = async (

        id,

        payload

    ) => {

        await payrollService.markSalaryPaid(

            id,

            payload

        );

        await loadPayrolls();

    };


    const deletePayroll = async (id) => {

        await payrollService.deletePayroll(id);

        await loadPayrolls();

    };


    const refresh = () => {

        loadPayrolls();

    };

    return {

        payrolls,

        loading,

        error,

        pagination,

        filters,

        sortBy,

        sortOrder,

        loadPayrolls,

        refresh,

        changePage,

        updateFilters,

        applyFilters,

        resetFilters,

        handleSort,

        approvePayroll,

        markPaid,

        deletePayroll

    };

}