"use client";

import PageHeader from "../../components/admin/common/PageHeader";
import SalaryHeadTable from "../../components/admin/salary/SalaryHeadTable";
import useSalaryHeads from "../../hooks/useSalaryHeads";
import Pagination from "../../components/admin/common/Pagination";
export default function SalaryHeadsPage() {

   const {

    loading,
    salaryHeads,
    deleteSalaryHead,

    currentPage,
    totalPages,
    totalRecords,
    PER_PAGE,
    setCurrentPage,

} = useSalaryHeads();

    return (

        <div className="space-y-6">

            <PageHeader

                title="Salary Heads"

                breadcrumb={[

                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },

                    {
                        label: "Payroll",
                    },

                    {
                        label: "Salary Heads",
                    },

                ]}
                buttonText="Create Head"
                buttonLink="/admin/salary-heads/create"

            />

            <div className="rounded-xl overflow-hidden border border-slate-200">

                <SalaryHeadTable
                    loading={loading}
                    data={salaryHeads}
                    onDelete={deleteSalaryHead}
                />

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalRecords={totalRecords}
                    perPage={PER_PAGE}
                    label="Salary Heads"
                    onPageChange={setCurrentPage}
                />

            </div>

        </div>

    );

}