"use client";

import { useEffect, useState } from "react";
import {

    getLeaveReport,

    getLeaveReportFilters,

    exportLeaveReport

} from "../../../services/report.service";

import LeaveReportHeader from "../../../components/admin/reports/LeaveReportHeader";
import LeaveReportFilters from "../../../components/admin/reports/LeaveReportFilters";
import LeaveReportTable from "../../../components/admin/reports/LeaveReportTable";
export default function LeaveReportPage() {

    const [loading, setLoading] = useState(false);

    const [leaveData, setLeaveData] = useState([]);

    const [pagination, setPagination] = useState({});

    const [filterOptions, setFilterOptions] = useState({

        branches: [],

        departments: [],

        employees: [],

        clients: [],

        sites: [],

        leaveTypes: [],

        statuses: []

    });

    const [filters, setFilters] = useState({

        page: 1,

        limit: 10,

        search: "",

        branch: "",

        department: "",

        employee: "",

        client: "",

        site: "",

        leaveType: "",

        status: "",

        dateFrom: "",

        dateTo: ""

    });
const handleFilterChange = (name, value) => {

    setFilters((prev) => ({

        ...prev,

        page: 1,

        [name]: value,

    }));

};

const handlePageChange = (page) => {

    setFilters((prev) => ({

        ...prev,

        page,

    }));

};
    useEffect(() => {

        loadFilters();

    }, []);

    useEffect(() => {

        loadLeaveReport();

    }, [filters]);

    const loadFilters = async () => {

        try {

            const response = await getLeaveReportFilters();

            setFilterOptions(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const loadLeaveReport = async () => {

        try {

            setLoading(true);

            const response = await getLeaveReport(filters);

            setLeaveData(response.data);

            setPagination(response.pagination);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

 const exportExcel = async () => {

    try {

        const blob = await exportLeaveReport(filters);

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "Leave_Report.xlsx";

        document.body.appendChild(link);

        link.click();

        link.remove();

        window.URL.revokeObjectURL(url);

    } catch (err) {

        console.error(err);

    }

};
    return (

        <div className="space-y-6">

            <LeaveReportHeader

                onExport={exportExcel}

            />

            <LeaveReportFilters

                filters={filters}

                filterOptions={filterOptions}

                onChange={handleFilterChange}

            />

            <LeaveReportTable

                loading={loading}

                leaves={leaveData}

                pagination={pagination}

                onPageChange={handlePageChange}

            />

        </div>

    );

}