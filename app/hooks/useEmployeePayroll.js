"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { getPayrolls } from "../services/payroll.service";

export default function useEmployeePayroll() {

    const [loading, setLoading] = useState(true);

    const [payrolls, setPayrolls] = useState([]);

    const [page, setPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    const [month, setMonth] = useState("");

    const [year, setYear] = useState("");

    const [status, setStatus] = useState("");

    useEffect(() => {

        fetchPayrolls();

    }, [page, month, year, status]);

   async function fetchPayrolls() {

    try {

        setLoading(true);

        const result = await getPayrolls({

            page,

            month,

            year,

            paymentStatus: status,

        });

        setPayrolls(result.data || []);

        setTotalPages(result.totalPages || 1);

    }

    catch (error) {

        console.error(error);

        toast.error(

            error?.response?.data?.message ||

            "Unable to load payroll."

        );

    }

    finally {

        setLoading(false);

    }

}

    const latestPayroll = useMemo(() => {

        if (!payrolls.length) return null;

        return payrolls[0];

    }, [payrolls]);

    return {

        loading,

        payrolls,

        latestPayroll,

        page,

        totalPages,

        month,

        year,

        status,

        setPage,

        setMonth,

        setYear,

        setStatus,

        refresh: fetchPayrolls,

    };

}