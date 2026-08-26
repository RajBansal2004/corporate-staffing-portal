"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    useParams,
    useRouter,
} from "next/navigation";

import { ArrowLeft } from "lucide-react";

import { toast } from "sonner";

import PageHeader
    from "../../../../components/admin/common/PageHeader";

import ServiceForm
    from "../../../../components/admin/services/ServiceForm";

import {
    getService,
    updateService,
} from "../../../../services/service.service";


export default function EditServicePage() {

    const router = useRouter();

    const params = useParams();

    const id = params.id;


    const [service, setService] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);


    useEffect(() => {

        async function load() {

            try {

                const res =
                    await getService(id);

                setService(res.data);

            } catch {

                toast.error(
                    "Unable to load service."
                );

                router.push(
                    "/admin/services"
                );

            } finally {

                setLoading(false);

            }

        }


        if (id) {

            load();

        }

    }, [id]);


    const handleSubmit =
        async (data) => {

            try {

                setSaving(true);

                await updateService(
                    id,
                    data
                );

                toast.success(
                    "Service Updated Successfully"
                );

                router.push(
                    "/admin/services"
                );

                router.refresh();

            } catch (err) {

                toast.error(

                    err.response?.data?.message ||
                    "Unable to update service."

                );

            } finally {

                setSaving(false);

            }

        };


    if (loading) {

        return (

            <div className="
            rounded-xl
            bg-white
            p-10
            text-center
            text-sm
            text-slate-500
            ">

                Loading service...

            </div>

        );

    }


    return (

        <div className="space-y-6">


            <PageHeader

                title="Edit Service"

                description="Update service information."

                breadcrumb={[

                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },

                    {
                        label: "Services",
                        href: "/admin/services",
                    },

                    {
                        label: "Edit",
                    },

                ]}

            />


            <ServiceForm

                defaultValues={service}

                loading={saving}

                onSubmit={handleSubmit}

            />

        </div>

    );

}