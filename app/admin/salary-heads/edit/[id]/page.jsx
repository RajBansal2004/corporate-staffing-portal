"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

import PageHeader from "../../../../components/admin/common/PageHeader";
import SalaryHeadForm from "../../../../components/admin/salary/SalaryHeadForm";

import useSalaryHeads from "../../../../hooks/useSalaryHeads";
import { getSalaryHead } from "../../../../services/salaryHead.service";

export default function EditSalaryHeadPage() {

    const { id } = useParams();

    const router = useRouter();

    const {

        form,
        setForm,
        saving,
        saveSalaryHead,
        setEditing,

    } = useSalaryHeads();

    useEffect(() => {

        loadData();

    }, []);

    async function loadData() {

        const res = await getSalaryHead(id);

        const item = res.data;

        setEditing(id);

        setForm({

            headName: item.headName,
            headType: item.headType,
            calculationType: item.calculationType,
            calculationValue: item.calculationValue,
            taxable: item.taxable,
            sortOrder: item.sortOrder,
            status: item.status,

        });

    }

    const handleSubmit = async () => {

        const success = await saveSalaryHead();

        if (success !== false) {

            router.push("/admin/salary-heads");

        }

    };

    return (

        <div className="space-y-6">

            <PageHeader
                title="Edit Salary Head"
            />

            <SalaryHeadForm
                form={form}
                setForm={setForm}
                saving={saving}
                editing={true}
                onSubmit={handleSubmit}
            />

        </div>

    );

}