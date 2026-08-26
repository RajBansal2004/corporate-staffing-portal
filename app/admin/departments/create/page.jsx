"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import DepartmentForm from "../../../components/admin/departments/DepartmentForm";

import {
    createDepartment,
} from "../../../services/department.service";

export default function CreateDepartmentPage() {

    const router = useRouter();

    const [loading, setLoading] =
        useState(false);


    const handleSubmit = async (data) => {

        try {

            setLoading(true);

            await createDepartment(data);

            toast.success(
                "Department created successfully."
            );

            router.push(
                "/admin/departments"
            );

            router.refresh();

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to create department."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="space-y-6">

            <PageHeader
                title="Create Department"
                description="Add a new company department."
                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Departments",
                        href: "/admin/departments",
                    },
                    {
                        label: "Create",
                    },
                ]}
            />

            <DepartmentForm
                loading={loading}
                onSubmit={handleSubmit}
            />

        </div>

    );
}