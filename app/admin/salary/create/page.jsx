"use client";

import { useRouter } from "next/navigation";

import PageHeader from "../../../components/admin/common/PageHeader";
import SalaryStructureForm from "../../../components/admin/salary/SalaryStructureForm";
import useSalaryStructures from "../../../hooks/useSalaryStructures";

export default function CreateSalaryStructurePage() {

    const router = useRouter();

    const {

        form,
        setForm,

        salaryHeads,
        clients,
        sites,

        saving,
        editing,

        loadSites,

        addSalaryHead,
        removeSalaryHead,
        updateSalaryHead,

        saveStructure,

        grossSalary,
        monthlyCTC,
        annualCTC,

    } = useSalaryStructures();

    const handleSubmit = async () => {

        const success = await saveStructure();

        if (success !== false) {
            router.push("/admin/salary");
        }

    };

    return (

        <div className="space-y-6">

            <PageHeader
                title="Create Salary Structure"
                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Salary Structures",
                        href: "/admin/salary",
                    },
                    {
                        label: "Create",
                    },
                ]}
            />

            <SalaryStructureForm
                form={form}
                setForm={setForm}

                salaryHeads={salaryHeads}
                clients={clients}
                sites={sites}

                saving={saving}
                editing={editing}

                grossSalary={grossSalary}
                monthlyCTC={monthlyCTC}
                annualCTC={annualCTC}

                onClientChange={loadSites}

                onAddHead={addSalaryHead}
                onRemoveHead={removeSalaryHead}
                onHeadChange={updateSalaryHead}

                onSubmit={handleSubmit}
            />

        </div>

    );
}