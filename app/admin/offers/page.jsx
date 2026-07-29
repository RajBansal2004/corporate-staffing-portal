"use client";

import { useEffect, useMemo, useState } from "react";

import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";
import LoaderTable from "../../components/admin/common/LoaderTable";

import OfferSearch from "../../components/admin/offers/OfferSearch";
import OfferTable from "../../components/admin/offers/OfferTable";

import UploadOfferModal from "../../components/admin/offers/UploadOfferLetterModal";
import OfferModal from "../../components/admin/offers/OfferModal";
import RejectOfferModal from "../../components/admin/offers/RejectOfferModal";

import {

    getOffers,

    uploadOfferLetter,

    sendOffer,

    expireOffer,

    updateOffer,

    deleteOffer,

} from "../../services/offer.service";
import Pagination from "../../components/admin/common/Pagination";

export default function OfferPage() {

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [offers, setOffers] = useState([]);

    const [selected, setSelected] = useState(null);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [uploadOpen, setUploadOpen] = useState(false);

    const [editOpen, setEditOpen] = useState(false);

    const [rejectOpen, setRejectOpen] = useState(false);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        page: 1,
        totalPages: 1,
        total: 0
    });

    const limit = 10;
    useEffect(() => {

        loadOffers(page);

    }, [page]);

    async function loadOffers(currentPage = page) {

        try {

            setLoading(true);

            const res = await getOffers(
                currentPage,
                limit
            );

            setOffers(
                res.data || []
            );


            setPagination({

                page: res.page || 1,

                totalPages: res.totalPages || 1,

                total: res.total || 0

            });


        }
        catch (err) {

            console.error(err);

            toast.error(
                "Unable to load offers"
            );

        }
        finally {

            setLoading(false);

        }

    }

    const filtered = useMemo(() => {

        return offers.filter(item => {

            const candidate =

                item.candidate?.user?.name ||

                item.candidate?.name ||

                "";

            const client =

                item.client?.companyName ||

                "";

            const matchSearch =

                candidate.toLowerCase().includes(

                    search.toLowerCase()

                ) ||

                client.toLowerCase().includes(

                    search.toLowerCase()

                );

            const matchStatus =

                !status ||

                item.status === status;

            return (

                matchSearch &&

                matchStatus

            );

        });

    }, [

        offers,

        search,

        status,

    ]);

    async function handleUpload(file) {

        try {

            setSaving(true);

            const formData = new FormData();

            formData.append(

                "offerLetter",

                file

            );

            await uploadOfferLetter(

                selected._id,

                formData

            );

            toast.success(

                "Offer Letter Uploaded"

            );

            setUploadOpen(false);

            loadOffers();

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

    async function handleSend(offer) {

        try {

            await sendOffer(

                offer._id

            );

            toast.success(

                "Offer Sent"

            );

            loadOffers();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to Send Offer"

            );

        }

    }

    async function handleExpire(offer) {

        try {

            await expireOffer(

                offer._id

            );

            toast.success(

                "Offer Expired"

            );

            loadOffers();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to Expire Offer"

            );

        }

    }

    async function handleUpdate(data) {

        try {

            setSaving(true);

            await updateOffer(

                selected._id,

                data

            );

            toast.success(

                "Offer Updated"

            );

            setEditOpen(false);

            loadOffers();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to Update Offer"

            );

        }

        finally {

            setSaving(false);

        }

    }

    async function handleDelete(id) {

        try {

            await deleteOffer(id);

            toast.success(

                "Offer Deleted"

            );

            loadOffers();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to Delete Offer"

            );

        }

    }
    return (

        <>

            <div className="space-y-6">

                <PageHeader

                    title="Offer Management"

                    breadcrumb={[

                        {

                            label: "Dashboard",

                            href: "/admin/dashboard",

                        },

                        {

                            label: "Offers",

                        },

                    ]}

                    showButton={false}

                />

                {/* Search */}

                <div className="rounded-2xl border border-[#1D4ED8] bg-white p-5">

                    <OfferSearch

                        search={search}

                        onSearch={setSearch}

                        status={status}

                        onStatus={setStatus}

                        onClear={() => {

                            setSearch("");

                            setStatus("");

                        }}

                    />

                </div>

                {/* Loading */}

                {

                    loading && (

                        <LoaderTable />

                    )

                }

                {/* Empty */}

                {

                    !loading &&

                    filtered.length === 0 && (

                        <EmptyState

                            title="No Offers Found"

                            description="Offer records are not available."

                        />

                    )

                }

                {/* Table */}

                {

                    !loading &&

                    filtered.length > 0 && (

                        <OfferTable

                            offers={filtered}

                            onView={(item) => {

                                window.location.href =

                                    `/admin/offers/${item._id}`;

                            }}

                            onUpload={(item) => {

                                setSelected(item);

                                setUploadOpen(true);

                            }}

                            onEdit={(item) => {

                                setSelected(item);

                                setEditOpen(true);

                            }}

                            onSend={handleSend}

                            onExpire={handleExpire}

                            onDelete={(item) => {

                                handleDelete(item._id);

                            }}

                        />

                    )

                }
                <Pagination

                    currentPage={pagination.page}

                    totalPages={pagination.totalPages}

                    totalRecords={pagination.total}

                    perPage={limit}

                    label="Offers"

                    onPageChange={(p) => {

                        setPage(p);

                    }}

                />
            </div>

            {/* Upload Letter */}

            <UploadOfferModal

                open={uploadOpen}

                offer={selected}

                loading={saving}

                onClose={() => {

                    setUploadOpen(false);

                    setSelected(null);

                }}

                onSubmit={handleUpload}

            />

            {/* Edit Offer */}

            <OfferModal

                open={editOpen}

                offer={selected}

                loading={saving}

                onClose={() => {

                    setEditOpen(false);

                    setSelected(null);

                }}

                onSubmit={handleUpdate}

            />

            {/* Reject Modal */}

            <RejectOfferModal

                open={rejectOpen}

                offer={selected}

                loading={saving}

                onClose={() => {

                    setRejectOpen(false);

                    setSelected(null);

                }}

                onSubmit={() => { }}

            />

        </>

    );
}