"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import DeploymentForm from "../../../components/admin/deployments/DeploymentForm";

import { createDeployment } from "../../../services/deployment.service";

export default function CreateDeploymentPage() {

    const router = useRouter();

    const [loading, setLoading] = useState(false);

    async function handleSubmit(formData) {

        try {

            setLoading(true);

            await createDeployment(formData);

            toast.success("Employee deployed successfully.");

            router.push("/admin/deployments");

        } catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to deploy employee."

            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="space-y-6">

            {/* Header */}

            <div className="flex items-center justify-between">

                <div>

                    <div className="flex items-center gap-3">

                        <Link

                            href="/admin/deployments"

                            className="flex h-10 w-10 items-center justify-center rounded-xl border hover:bg-slate-100"

                        >

                            <ArrowLeft size={18} />

                        </Link>

                        <div>

                            <h1 className="text-3xl font-bold text-slate-800">

                                Deploy Employee

                            </h1>

                            <p className="mt-1 text-sm text-slate-500">

                                Create a new employee deployment.

                            </p>

                        </div>

                    </div>

                </div>

            </div>

            {/* Form */}

            <div className="rounded-3xl border border-[#2563EB] bg-white shadow-sm">

                <DeploymentForm

                    loading={loading}

                    onSubmit={handleSubmit}

                />

            </div>

        </div>

    );

}