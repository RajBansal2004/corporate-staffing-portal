"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { getDashboard } from "../services/employee.service";

export default function useEmployeeDashboard() {

    const [loading, setLoading] = useState(false);

    const [dashboard, setDashboard] = useState(null);

    const fetchDashboard = async () => {

        try {

            setLoading(true);

            const res = await getDashboard();

            setDashboard(res.data);

        } catch (error) {

            console.log(error);

            toast.error(
                error?.response?.data?.message ||
                "Unable to load dashboard"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchDashboard();

    }, []);

    return {

        loading,

        dashboard,

        employee: dashboard?.employee,

        attendance: dashboard?.attendance,

        leave: dashboard?.leave,

        payroll: dashboard?.payroll,

        notices: dashboard?.notices,

        fetchDashboard

    };

}