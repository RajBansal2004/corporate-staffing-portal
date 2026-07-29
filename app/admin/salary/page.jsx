"use client";

import PageHeader from "../../components/admin/common/PageHeader";
import SalaryStructureTable from "../../components/admin/salary/SalaryStructureTable";
import useSalaryStructures from "../../hooks/useSalaryStructures";

export default function SalaryStructuresPage() {

    const {
        structures,
        salaryHeads,
        clients,
        sites,

        loading,
        saving,
        editing,

        form,
        setForm,

        loadSites,

        addSalaryHead,
        removeSalaryHead,
        updateSalaryHead,

        saveStructure,
        editStructure,
        deleteStructure,

        grossSalary,
        monthlyCTC,
        annualCTC,

        // NEW
        page,
        total,
        totalPages,
        limit,
        changePage,

    } = useSalaryStructures();

    return (

        <div className="space-y-6">

            <PageHeader

                title="Salary Structures"

                breadcrumb={[

                    {

                        label: "Dashboard",

                        href: "/admin/dashboard",

                    },

                    {

                        label: "Salary Structures",

                    },

                ]}
                buttonText="Create Structure"
                buttonLink="/admin/salary/create"

            />
            <SalaryStructureTable
                loading={loading}
                structures={structures}
                onEdit={editStructure}
                onDelete={deleteStructure}
                page={page}
                total={total}
                totalPages={totalPages}
                limit={limit}
                onPageChange={changePage}
            />

        </div>

    );

}