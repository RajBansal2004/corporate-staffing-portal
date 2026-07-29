"use client";

import { useEffect, useState } from "react";
import * as leadService from "../services/lead.service";

export default function useLead(initialFilters = {}) {

    const [loading, setLoading] = useState(false);

    const [dashboard, setDashboard] = useState(null);

    const [leads, setLeads] = useState([]);

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
    });

    const [filters, setFilters] = useState({
        search: "",
        status: "",
        priority: "",
        service: "",
        startDate: "",
        endDate: "",
        page: 1,
        limit: 10,
        ...initialFilters,
    });

    const loadDashboard = async () => {
        try {
            const res = await leadService.getDashboard();
            setDashboard(res.data.data);
        } catch (err) {
            console.error(err);
        }
    };

    const loadLeads = async () => {
        setLoading(true);

        try {
            const res = await leadService.getLeads(filters);

            setLeads(res.data.data);

            setPagination({
                page: res.data.page,
                limit: res.data.limit,
                total: res.data.total,
                totalPages: res.data.totalPages,
            });

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboard();
    }, []);

    useEffect(() => {
        loadLeads();
    }, [filters]);

    return {
        loading,

        dashboard,

        leads,

        pagination,

        filters,

        setFilters,

        refresh: loadLeads,
    };
}