"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import PageHeader from "../../../../components/admin/common/PageHeader";
import NoticeForm from "../../../../components/admin/notices/NoticeForm";

import {
    getNotice,
    updateNotice,
} from "../../../../services/notice.service";

export default function EditNoticePage() {

    const params = useParams();
    const router = useRouter();

    const id = params?.id;

    const [notice, setNotice] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);


    // =====================================================
    // Load Notice
    // =====================================================

    useEffect(() => {

        if (!id) {
            return;
        }

        const loadNotice = async () => {

            try {

                setLoading(true);

                const response =
                    await getNotice(id);

                console.log(
                    "EDIT NOTICE RESPONSE =>",
                    response
                );

                if (
                    !response?.success ||
                    !response?.data
                ) {

                    toast.error(
                        response?.message ||
                        "Notice not found."
                    );

                    router.push(
                        "/admin/notices"
                    );

                    return;
                }

                setNotice(
                    response.data
                );

            } catch (error) {

                console.error(
                    "LOAD NOTICE ERROR =>",
                    error
                );

                toast.error(
                    error.response?.data?.message ||
                    "Unable to load notice."
                );

                router.push(
                    "/admin/notices"
                );

            } finally {

                setLoading(false);

            }

        };


        loadNotice();

    }, [id, router]);


    // =====================================================
    // Update
    // =====================================================

    const handleSubmit = async (
        data
    ) => {

        try {

            setSaving(true);

            console.log(
                "UPDATE NOTICE DATA =>",
                data
            );

            await updateNotice(
                id,
                data
            );

            toast.success(
                "Notice updated successfully."
            );

            router.push(
                "/admin/notices"
            );

            router.refresh();

        } catch (error) {

            console.error(
                "UPDATE NOTICE ERROR =>",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to update notice."
            );

        } finally {

            setSaving(false);

        }

    };


    // =====================================================
    // Loading
    // =====================================================

    if (loading) {

        return (

            <div
                className="
                    flex
                    min-h-[400px]
                    items-center
                    justify-center
                "
            >

                <div
                    className="
                        flex
                        items-center
                        gap-2
                        text-sm
                        text-slate-500
                    "
                >

                    <Loader2
                        size={18}
                        className="animate-spin"
                    />

                    Loading notice...

                </div>

            </div>

        );

    }


    // =====================================================
    // Not Found
    // =====================================================

    if (!notice) {

        return (

            <div
                className="
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    p-10
                    text-center
                "
            >

                <p
                    className="
                        text-sm
                        text-slate-500
                    "
                >
                    Notice not found.
                </p>

            </div>

        );

    }


    // =====================================================
    // Render
    // =====================================================

    return (

        <div className="space-y-6">

            <PageHeader

                title="Edit Notice"

                description="Update notice information."

                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Notices",
                        href: "/admin/notices",
                    },
                    {
                        label: "Edit",
                    },
                ]}

            />


            <NoticeForm

                loading={saving}

                /*
                 * IMPORTANT:
                 * NoticeForm expects defaultValues,
                 * NOT initialData.
                 */

                defaultValues={notice}

                onSubmit={
                    handleSubmit
                }

            />

        </div>

    );

}