"use client";

import { useEffect, useState } from "react";

import { useParams, useRouter } from "next/navigation";

import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import Loader from "../../../components/admin/common/LoaderTable";
import EmptyState from "../../../components/admin/common/EmptyState";

import OfferDetails from "../../../components/admin/offers/details/OfferDetails";

import OfferModal from "../../../components/admin/offers/OfferModal";
import UploadOfferModal from "../../../components/admin/offers/UploadOfferModal";
import RejectOfferModal from "../../../components/admin/offers/RejectOfferModal";

import {

    getOffer,

    updateOffer,

    uploadOfferLetter,

    sendOffer,

    expireOffer,

    deleteOffer,

    rejectOffer,

} from "../../../services/offer.service";

export default function OfferDetailsPage() {

    const { id } = useParams();

    const router = useRouter();

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [offer, setOffer] = useState(null);

    const [editOpen, setEditOpen] = useState(false);

    const [uploadOpen, setUploadOpen] = useState(false);

    const [rejectOpen, setRejectOpen] = useState(false);

    useEffect(() => {

        if (id) {

            loadOffer();

        }

    }, [id]);

    async function loadOffer() {

        try {

            setLoading(true);

            const res = await getOffer(id);

            setOffer(res.data);

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to load offer."

            );

        }

        finally {

            setLoading(false);

        }

    }

    async function handleUpdate(data) {

        try {

            setSaving(true);

            await updateOffer(

                offer._id,

                data

            );

            toast.success(

                "Offer Updated"

            );

            setEditOpen(false);

            loadOffer();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Update Failed"

            );

        }

        finally {

            setSaving(false);

        }

    }

    async function handleUpload(file) {

        try {

            setSaving(true);

            const formData = new FormData();

            formData.append(

                "offerLetter",

                file

            );

            await uploadOfferLetter(

                offer._id,

                formData

            );

            toast.success(

                "Offer Letter Uploaded"

            );

            setUploadOpen(false);

            loadOffer();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Upload Failed"

            );

        }

        finally {

            setSaving(false);

        }

    }

    async function handleSend() {

        try {

            await sendOffer(

                offer._id

            );

            toast.success(

                "Offer Sent"

            );

            loadOffer();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to send offer"

            );

        }

    }

    async function handleReject(data) {

        try {

            setSaving(true);

            await rejectOffer(

                offer._id,

                data

            );

            toast.success(

                "Offer Rejected"

            );

            setRejectOpen(false);

            loadOffer();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to reject offer"

            );

        }

        finally {

            setSaving(false);

        }

    }

    async function handleExpire() {

        try {

            await expireOffer(

                offer._id

            );

            toast.success(

                "Offer Expired"

            );

            loadOffer();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to expire offer"

            );

        }

    }

    async function handleDelete() {

        try {

            await deleteOffer(

                offer._id

            );

            toast.success(

                "Offer Deleted"

            );

            router.push("/admin/offers");

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to delete offer"

            );

        }

    }
    function handleCreateJoining() {
        router.push(`/admin/joinings/create?offer=${offer._id}`);
    }

    if (loading) {

        return <Loader />;

    }

    if (!offer) {

        return (

            <EmptyState

                title="Offer Not Found"

                description="Offer record does not exist."

            />

        );

    }

    return (

        <>

            <div className="space-y-6">

                <PageHeader

                    title="Offer Details"

                    breadcrumb={[

                        {

                            label: "Offers",

                            href: "/admin/offers",

                        },

                        {

                            label: "Offer Details",

                        },

                    ]}

                    showButton={false}

                />

                <OfferDetails
                    offer={offer}
                    refresh={loadOffer}
                    onUpload={() =>
                        setUploadOpen(true)
                    }
                    onSend={handleSend}
                    onAccept={() => { }}
                    onReject={() =>
                        setRejectOpen(true)
                    }
                    onExpire={handleExpire}
                    onEdit={() =>
                        setEditOpen(true)
                    }
                    onDelete={handleDelete}
                    onCreateJoining={handleCreateJoining}
                />

            </div>

            <OfferModal

                open={editOpen}

                offer={offer}

                loading={saving}

                onClose={() =>

                    setEditOpen(false)

                }

                onSubmit={handleUpdate}

            />

            <UploadOfferModal

                open={uploadOpen}

                offer={offer}

                loading={saving}

                onClose={() =>

                    setUploadOpen(false)

                }

                onSubmit={handleUpload}

            />

            <RejectOfferModal

                open={rejectOpen}

                offer={offer}

                loading={saving}

                onClose={() =>

                    setRejectOpen(false)

                }

                onSubmit={handleReject}

            />

        </>

    );

}