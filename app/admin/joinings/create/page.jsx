"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import Loader from "../../../components/admin/common/LoaderTable";
import EmptyState from "../../../components/admin/common/EmptyState";

import JoiningForm from "../../../components/admin/joinings/JoiningForm";

import { getOffer } from "../../../services/offer.service";
import { createJoining } from "../../../services/joining.service";

export default function CreateJoiningPage() {

    const router = useRouter();
    const searchParams = useSearchParams();

    const offerId = searchParams.get("offer");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [offer, setOffer] = useState(null);

    useEffect(() => {

        if (offerId) {
            loadOffer();
        }

    }, [offerId]);

    async function loadOffer() {

        try {

            setLoading(true);

            const res = await getOffer(offerId);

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

    async function handleSubmit(values) {

        try {

            setSaving(true);

            const payload = {

                offer: offer._id,

                joiningDate: values.joiningDate,

                reportingDate: values.reportingDate,

                reportingTime: values.reportingTime,

                reportingLocation: values.reportingLocation,

                reportingManager: values.reportingManager,

                remarks: values.remarks,

            };

            const res = await createJoining(payload);

            toast.success("Joining Created Successfully");

            router.push(
                `/admin/joinings/${res.data._id}`
            );

        }
        catch (err) {

            toast.error(
                err.response?.data?.message ||
                "Unable to create joining."
            );

        }
        finally {

            setSaving(false);

        }

    }

    if (loading) {

        return <Loader />;

    }

    if (!offer) {

        return (

            <EmptyState

                title="Offer Not Found"

                description="Offer details could not be loaded."

            />

        );

    }

    return (

        <div className="space-y-6">

            <PageHeader

                title="Create Joining"

                breadcrumb={[

                    {

                        label: "Joinings",

                        href: "/admin/joinings",

                    },

                    {

                        label: "Create",

                    },

                ]}

                showButton={false}

            />

            <JoiningForm

                offer={offer}

                loading={saving}

                onSubmit={handleSubmit}

            />

        </div>

    );

}