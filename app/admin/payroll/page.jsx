"use client";

import Link from "next/link";
import { Plus, RefreshCw } from "lucide-react";

import usePayroll from "../../hooks/usePayroll";
import PayrollStats from "../../components/admin/payroll/PayrollStats";
import PayrollFilters from "../../components/admin/payroll/PayrollFilters";
import PayrollTable from "../../components/admin/payroll/PayrollTable";
import PageHeader from "../../components/admin/common/PageHeader";
import PayrollPaymentModal from "../../components/admin/payroll/PayrollPaymentModal";
import { useState } from "react";

export default function PayrollPage() {
    const [selectedPayroll, setSelectedPayroll] = useState(null);

    const [paymentModalOpen, setPaymentModalOpen] = useState(false);

    const {

        payrolls,

        loading,

        error,

        filters,

        pagination,

        sortBy,

        sortOrder,

        updateFilters,

        applyFilters,

        resetFilters,

        handleSort,

        approvePayroll,

        markPaid,

        deletePayroll,

        refresh,

        changePage

    } = usePayroll();

    return (

        <div className="space-y-6">

            <PageHeader

                title="Payroll Managements"

                breadcrumb={[

                    {

                        label: "Dashboard",

                        href: "/admin/payroll",

                    },

                    {

                        label: "Payroll",

                    },

                ]}

                buttonText="Generate Payroll"

                buttonLink="/admin/payroll/generate"

            />

            {/* Error */}

            {

                error && (

                    <div
                        className="
                            rounded-xl
                            border
                            border-red-200
                            bg-red-50
                            p-4
                            text-red-700
                        "
                    >

                        {error}

                    </div>

                )

            }

            {/* Stats */}

            <PayrollStats

                payrolls={payrolls}

            />

            {/* Filters */}

            <PayrollFilters

                filters={filters}

                onChange={updateFilters}

                onSearch={applyFilters}

                onReset={resetFilters}

            />

            {/* Table */}

            <PayrollTable

                payrolls={payrolls}

                loading={loading}

                sortBy={sortBy}

                sortOrder={sortOrder}

                onSort={handleSort}

                onApprove={approvePayroll}

                onPay={(payroll) => {

                    setSelectedPayroll(payroll);

                    setPaymentModalOpen(true);

                }}

                onDelete={deletePayroll}

            />
            <PayrollPaymentModal

    open={paymentModalOpen}

    onClose={() => {

        setPaymentModalOpen(false);

        setSelectedPayroll(null);

    }}

    onSubmit={async (payload) => {

        await markPaid(

            selectedPayroll._id,

            payload

        );

        setPaymentModalOpen(false);

        setSelectedPayroll(null);

    }}

/>

            {/* Pagination */}

            <div className="flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">

                <div className="text-sm text-slate-500">

                    Total Payrolls: <strong>{pagination.total}</strong>

                </div>

                <div className="flex items-center gap-2">

                    <button

                        disabled={pagination.page <= 1}

                        onClick={() =>

                            changePage(

                                pagination.page - 1

                            )

                        }

                        className="
                            rounded-lg
                            border
                            border-slate-300
                            px-4
                            py-2
                            text-sm
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "

                    >

                        Previous

                    </button>

                    <span className="px-3 text-sm font-medium">

                        {pagination.page}

                        {" / "}

                        {pagination.totalPages}

                    </span>

                    <button

                        disabled={

                            pagination.page >=

                            pagination.totalPages

                        }

                        onClick={() =>

                            changePage(

                                pagination.page + 1

                            )

                        }

                        className="
                            rounded-lg
                            border
                            border-slate-300
                            px-4
                            py-2
                            text-sm
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "

                    >

                        Next

                    </button>

                </div>

            </div>

        </div>

    );

}