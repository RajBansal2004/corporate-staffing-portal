"use client";

import { useMemo, useState } from "react";

import LeaveToolbar from "./LeaveToolbar";
import LeaveBulkActions from "./LeaveBulkActions";
import LeaveTable from "./LeaveTable";

export default function LeaveApprovalQueue({

    data = [],

    loading = false,

    onApprove,

    onReject,

    onBulkApprove,

    onBulkReject,

    onExport,

}) {

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [department, setDepartment] = useState("");

    const [leaveType, setLeaveType] = useState("");

    const [sortBy, setSortBy] = useState("createdAt");

    const [sortOrder, setSortOrder] = useState("desc");

    const [page, setPage] = useState(1);

    const limit = 10;
    const [selectedRows, setSelectedRows] = useState([]);

    function handleResetFilters() {

        setSearch("");

        setStatus("");

        setDepartment("");

        setLeaveType("");

        setPage(1);

    }


    function handleSort(column) {

        if (sortBy === column) {

            setSortOrder((prev) =>

                prev === "asc"

                    ? "desc"

                    : "asc"

            );

            return;

        }

        setSortBy(column);

        setSortOrder("asc");

    }

    function handleSelect(id) {

        setSelectedRows((prev) => {

            if (prev.includes(id)) {

                return prev.filter(

                    (item) => item !== id

                );

            }

            return [...prev, id];

        });

    }

    function handleSelectAll(rows) {

        setSelectedRows(rows);

    }

    /*
    |--------------------------------------------------------------------------
    | Pagination
    |--------------------------------------------------------------------------
    */

    function handlePageChange(newPage) {

        setPage(newPage);

    }
    /*
|--------------------------------------------------------------------------
| Filtered Data
|--------------------------------------------------------------------------
*/

    const filteredData = useMemo(() => {

        let rows = [...data];

        /*
        |--------------------------------------------------------------------------
        | Search
        |--------------------------------------------------------------------------
        */

        if (search.trim()) {

            const keyword = search.toLowerCase();

            rows = rows.filter((item) => {

                return (

                    item.leaveNo?.toLowerCase().includes(keyword) ||

                    item.employee?.user?.name
                        ?.toLowerCase()
                        .includes(keyword) ||

                    item.employee?.employeeId
                        ?.toLowerCase()
                        .includes(keyword)

                );

            });

        }

        /*
        |--------------------------------------------------------------------------
        | Status
        |--------------------------------------------------------------------------
        */

        if (status) {

            rows = rows.filter(

                (item) => item.status === status

            );

        }

        /*
        |--------------------------------------------------------------------------
        | Department
        |--------------------------------------------------------------------------
        */

        if (department) {

            rows = rows.filter(

                (item) =>

                    item.employee?.department?.name ===
                    department

            );

        }

        /*
        |--------------------------------------------------------------------------
        | Leave Type
        |--------------------------------------------------------------------------
        */

        if (leaveType) {

            rows = rows.filter(

                (item) =>

                    item.leaveType === leaveType

            );

        }

        /*
        |--------------------------------------------------------------------------
        | Sorting
        |--------------------------------------------------------------------------
        */

        rows.sort((a, b) => {

            let valueA;

            let valueB;

            switch (sortBy) {

                case "employee":

                    valueA =
                        a.employee?.user?.name || "";

                    valueB =
                        b.employee?.user?.name || "";

                    break;

                default:

                    valueA = a[sortBy];

                    valueB = b[sortBy];

            }

            if (valueA < valueB) {

                return sortOrder === "asc"

                    ? -1

                    : 1;

            }

            if (valueA > valueB) {

                return sortOrder === "asc"

                    ? 1

                    : -1;

            }

            return 0;

        });

        return rows;

    }, [

        data,

        search,

        status,

        department,

        leaveType,

        sortBy,

        sortOrder,

    ]);

    /*
    |--------------------------------------------------------------------------
    | Pagination
    |--------------------------------------------------------------------------
    */

    const total = filteredData.length;

    const totalPages = Math.max(

        1,

        Math.ceil(total / limit)

    );

    const paginatedData = useMemo(() => {

        const start = (page - 1) * limit;

        return filteredData.slice(

            start,

            start + limit

        );

    }, [

        filteredData,

        page,

    ]);

    /*
    |--------------------------------------------------------------------------
    | Bulk Actions
    |--------------------------------------------------------------------------
    */

    function handleBulkApprove() {

        if (!selectedRows.length) return;

        onBulkApprove?.(selectedRows);

        setSelectedRows([]);

    }

    function handleBulkReject() {

        if (!selectedRows.length) return;

        onBulkReject?.(selectedRows);

        setSelectedRows([]);

    }

    /*
    |--------------------------------------------------------------------------
    | Export
    |--------------------------------------------------------------------------
    */

    function handleExport() {

        onExport?.(filteredData);

    }

    return (

        <div className="space-y-6">

            {/* Toolbar */}

            <LeaveToolbar

                filters={{

                    search,

                    status,

                    department,

                    leaveType,

                }}

                onChange={(filters) => {

                    setSearch(filters.search);

                    setStatus(filters.status);

                    setDepartment(filters.department);

                    setLeaveType(filters.leaveType);

                    setPage(1);

                }}

                onReset={handleResetFilters}

                onExport={handleExport}

                departments={[
                    { value: "HR", label: "HR" },
                    { value: "IT", label: "IT" },
                    { value: "Finance", label: "Finance" },
                    { value: "Sales", label: "Sales" },
                ]}

                leaveTypes={[
                    { value: "Casual", label: "Casual" },
                    { value: "Sick", label: "Sick" },
                    { value: "Earned", label: "Earned" },
                    { value: "Maternity", label: "Maternity" },
                ]}

            />

            {/* Bulk Actions */}

            {

                selectedRows.length > 0 && (

                    <LeaveBulkActions

                        selectedCount={selectedRows.length}

                        onApprove={handleBulkApprove}

                        onReject={handleBulkReject}

                        onClear={() =>

                            setSelectedRows([])

                        }

                    />

                )

            }

            {/* Table */}

            <LeaveTable

                data={paginatedData}

                loading={loading}

                selectedRows={selectedRows}

                sortBy={sortBy}

                sortOrder={sortOrder}

                onSort={handleSort}

                onSelect={handleSelect}

                onSelectAll={handleSelectAll}

                onView={(leave) =>

                    console.log("View", leave)

                }

                onApprove={onApprove}

                onReject={onReject}

                pagination={{

                    page,

                    limit,

                    total,

                    totalPages,

                }}

                onPageChange={handlePageChange}

            />

        </div>
    )
}