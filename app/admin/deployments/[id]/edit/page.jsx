"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import DeploymentForm from "../../../../components/admin/deployments/DeploymentForm";

import {
    getDeployment,
    updateDeployment,
} from "../../../../services/deployment.service";

export default function EditDeploymentPage() {

    const router = useRouter();

    const { id } = useParams();

    const [deployment, setDeployment] = useState(null);

    const [loading, setLoading] = useState(false);

    const [pageLoading, setPageLoading] = useState(true);

    useEffect(() => {

        if (id) {

            loadDeployment();

        }

    }, [id]);

    async function loadDeployment() {

        try {

            setPageLoading(true);

            const res = await getDeployment(id);

            setDeployment(res.data);

        } catch {

            toast.error("Unable to load deployment");

            router.push("/admin/deployments");

        } finally {

            setPageLoading(false);

        }

    }

    async function handleSubmit(formData) {

        try {

            setLoading(true);

            await updateDeployment(

                id,

                formData

            );

            toast.success(

                "Deployment Updated Successfully"

            );

            router.push("/admin/deployments");

        } catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to update deployment"

            );

        } finally {

            setLoading(false);

        }

    }

    if (pageLoading) {

        return (

            <div className="flex h-96 items-center justify-center">

                <div className="text-slate-500">

                    Loading Deployment...

                </div>

            </div>

        );

    }

    return (

        <div className="space-y-6">

            {/* Header */}

            <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                    <Link

                        href="/admin/deployments"

                        className="flex h-10 w-10 items-center justify-center rounded-xl border hover:bg-slate-100"

                    >

                        <ArrowLeft size={18} />

                    </Link>

                    <div>

                        <h1 className="text-3xl font-bold">

                            Edit Deployment

                        </h1>

                        <p className="mt-1 text-slate-500">

                            Update deployment information.

                        </p>

                    </div>

                </div>

            </div>

            {/* Form */}

            <div className="rounded-3xl border bg-white shadow-sm">

                <DeploymentForm

                    defaultValues={deployment}

                    loading={loading}

                    onSubmit={handleSubmit}

                />

            </div>

        </div>

    );

}