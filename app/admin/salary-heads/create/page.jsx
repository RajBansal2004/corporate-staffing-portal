"use client";

import { useRouter } from "next/navigation";

import PageHeader from "../../../components/admin/common/PageHeader";
import SalaryHeadForm from "../../../components/admin/salary/SalaryHeadForm";
import useSalaryHeads from "../../../hooks/useSalaryHeads";

export default function CreateSalaryHeadPage() {

    const router = useRouter();

    const {

        form,
        setForm,

        saving,
        editing,

        saveSalaryHead,

    } = useSalaryHeads();

    const handleSubmit = async () => {

        const success = await saveSalaryHead();

        if (success !== false) {
            router.push("/admin/salary-heads");
        }
    };

    return (

        <div className="space-y-6">

            <PageHeader
                title="Create Salary Head"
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
                        href: "/admin/salary-heads",
                    },
                    {
                        label: "Create",
                    },
                ]}
            />

            <SalaryHeadForm
                form={form}
                setForm={setForm}
                saving={saving}
                editing={editing}
                onSubmit={handleSubmit}
            />

        </div>

    );
}