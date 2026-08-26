"use client";

import { useEffect, useState } from "react";

import {

    getPayrollReport,

    getPayrollReportFilters,

    exportPayrollReport

} from "../../../services/report.service";

import PayrollReportHeader from "../../../components/admin/reports/PayrollReportHeader";

import PayrollReportFilters from "../../../components/admin/reports/PayrollReportFilters";

import PayrollReportTable from "../../../components/admin/reports/PayrollReportTable";

import Pagination from "../../../components/admin/common/Pagination";

export default function PayrollReportPage() {
    const [payrolls, setPayrolls] = useState([]);

    const [filterOptions, setFilterOptions] = useState({});

    const [pagination, setPagination] = useState({});

    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState({

        page: 1,

        limit: 10,

        search: "",

        branch: "",

        department: "",

        employee: "",

        client: "",

        site: "",

        deployment: "",

        month: "",

        year: "",

        paymentStatus: ""

    });
    const loadPayrollReport = async () => {

        try {

            setLoading(true);

            const response = await getPayrollReport(filters);

            setPayrolls(response.data);

            setPagination(response.pagination);

        }

        finally {

            setLoading(false);

        }

    };
    const loadFilters = async () => {

        const response = await getPayrollReportFilters();

        setFilterOptions(response.data);

    };
    const handleFilterChange = (name, value) => {

        setFilters(prev => ({

            ...prev,

            page: 1,

            [name]: value

        }));

    };
    const handlePageChange = (page) => {

        setFilters(prev => ({

            ...prev,

            page

        }));

    };
    const exportExcel = async () => {

        try {

            const blob = await exportPayrollReport(filters);

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;

            link.download = "Payroll_Report.xlsx";

            document.body.appendChild(link);

            link.click();

            link.remove();

            window.URL.revokeObjectURL(url);

        }

        catch (err) {

            console.error(err);

        }

    };
    useEffect(() => {

        loadFilters();

    }, []);

    useEffect(() => {

        loadPayrollReport();

    }, [filters]);
    return (
        <>
            <div className="space-y-6">

                <PayrollReportHeader

                    onExport={exportExcel}

                />

                <PayrollReportFilters

                    filters={filters}

                    filterOptions={filterOptions}

                    onChange={handleFilterChange}

                    onReset={() =>

                        setFilters({

                            page: 1,

                            limit: 10,

                            search: "",

                            branch: "",

                            department: "",

                            employee: "",

                            client: "",

                            site: "",

                            deployment: "",

                            month: "",

                            year: "",

                            paymentStatus: ""

                        })

                    }

                />

                <PayrollReportTable

                    payrolls={payrolls}

                    loading={loading}

                />

                <Pagination

                    currentPage={pagination.page || 1}

                    totalPages={pagination.totalPages || 1}

                    totalRecords={pagination.total || 0}

                    perPage={filters.limit}

                    label="Payroll"

                    onPageChange={handlePageChange}

                />

            </div>
        </>
    )
}