"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import Loader from "../../../components/admin/common/LoaderTable";
import EmptyState from "../../../components/admin/common/EmptyState";

import JoiningDetails from "../../../components/admin/joinings/details/JoiningDetails";

import JoiningModal from "../../../components/admin/joinings/JoiningModal";
import UploadDocumentModal from "../../../components/admin/joinings/UploadDocumentModal";

import {

    getJoining,

    approveJoining,

    uploadJoiningDocument,

} from "../../../services/joining.service";

export default function JoiningDetailsPage() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [joining, setJoining] = useState(null);

    const [approveOpen, setApproveOpen] = useState(false);

    const [uploadOpen, setUploadOpen] = useState(false);

    useEffect(() => {

        if (id) {

            loadJoining();

        }

    }, [id]);

    async function loadJoining() {

        try {

            setLoading(true);

            const res = await getJoining(id);

            setJoining(res.data);

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to load joining."

            );

        }

        finally {

            setLoading(false);

        }

    }

    async function handleApprove() {

        try {

            setSaving(true);

            await approveJoining(

                joining._id

            );

            toast.success(

                "Joining Approved"

            );

            setApproveOpen(false);

            loadJoining();

        }

        finally {

            setSaving(false);

        }

    }

    async function handleUpload(formData) {

        try {

            setSaving(true);

            await uploadJoiningDocument(

                joining._id,

                formData

            );

            toast.success(

                "Document Uploaded"

            );

            setUploadOpen(false);

            loadJoining();

        }

        finally {

            setSaving(false);

        }

    }

    if (loading) {

        return <Loader />;

    }

    if (!joining) {

        return (

            <EmptyState

                title="Joining Not Found"

                description="Joining record does not exist."

            />

        );

    }

    return (

        <>

            <div className="space-y-6">

                <PageHeader

                    title="Joining Details"

                    breadcrumb={[

                        {

                            label: "Joinings",

                            href: "/admin/joinings",

                        },

                        {

                            label: "Joining Details",

                        },

                    ]}

                    showButton={false}

                />

                <JoiningDetails

                    joining={joining}

                    refresh={loadJoining}

                    onApprove={() =>

                        setApproveOpen(true)

                    }

                    onUpload={() =>

                        setUploadOpen(true)

                    }

                />

            </div>

            <JoiningModal

                open={approveOpen}

                joining={joining}

                loading={saving}

                onClose={() =>

                    setApproveOpen(false)

                }

                onSubmit={handleApprove}

            />

            <UploadDocumentModal

                open={uploadOpen}

                joining={joining}

                loading={saving}

                onClose={() =>

                    setUploadOpen(false)

                }

                onSubmit={handleUpload}

            />

        </>

    );

}