"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    Building2,
    MapPin,
    Phone,
    Mail,
    CalendarDays,
    Users,
    Clock3,
    FileText,
    Pencil,
} from "lucide-react";

import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";

import { getSite } from "../../../services/clientSite.service";

export default function ClientSiteDetailsPage() {

    const { id } = useParams();

    const router = useRouter();

    const [site, setSite] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadSite();

    }, []);

    async function loadSite() {

        try {

            setLoading(true);

            const res = await getSite(id);

            setSite(res.data);

        } catch {

            toast.error("Unable to load site.");

        } finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <div className="flex h-96 items-center justify-center">

                Loading...

            </div>

        );

    }

    if (!site) {

        return (

            <div className="text-center py-20">

                Site Not Found

            </div>

        );

    }

    return (

        <div className="space-y-6">

            <PageHeader

                title={site.siteName}

                subtitle={site.siteCode}

                breadcrumb={[

                    {

                        label: "Client Sites",

                        href: "/admin/client-sites",

                    },

                    {

                        label: site.siteName,

                    },

                ]}

                buttonText="Edit Site"

                buttonLink={`/admin/client-sites/${site._id}/edit`}

                buttonIcon={<Pencil size={18} />}

            />

            {/* Site Info */}

            <div className="grid gap-6 lg:grid-cols-2">

                <div className="rounded-2xl border bg-white p-6">

                    <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">

                        <Building2 size={20} />

                        Site Information

                    </h3>

                    <Info
                        label="Site Name"
                        value={site.siteName}
                    />

                    <Info
                        label="Site Code"
                        value={site.siteCode}
                    />

                    <Info
                        label="Client"
                        value={site.client?.companyName}
                    />

                    <Info
                        label="Status"
                        value={site.status}
                    />

                </div>

                {/* Contact */}

                <div className="rounded-2xl border bg-white p-6">

                    <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">

                        <Phone size={20} />

                        Contact Information

                    </h3>

                    <Info

                        label="Contact Person"

                        value={site.contactPerson}

                    />

                    <Info

                        label="Mobile"

                        value={site.contactNumber}

                    />

                    <Info

                        label="Email"

                        value={site.email}

                    />

                </div>

            </div>

            {/* Address */}

            <div className="rounded-2xl border bg-white p-6">

                <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">

                    <MapPin size={20} />

                    Address

                </h3>

                <div className="grid gap-5 md:grid-cols-2">

                    <Info
                        label="Address"
                        value={site.address}
                    />

                    <Info
                        label="City"
                        value={site.city}
                    />

                    <Info
                        label="State"
                        value={site.state}
                    />

                    <Info
                        label="Country"
                        value={site.country}
                    />

                    <Info
                        label="Pincode"
                        value={site.pincode}
                    />

                </div>

            </div>

            {/* Contract */}

            <div className="grid gap-6 lg:grid-cols-2">

                <div className="rounded-2xl border bg-white p-6">

                    <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">

                        <CalendarDays size={20} />

                        Contract

                    </h3>

                    <Info

                        label="Start Date"

                        value={
                            site.contractStartDate
                                ? new Date(
                                      site.contractStartDate
                                  ).toLocaleDateString()
                                : "-"
                        }

                    />

                    <Info

                        label="End Date"

                        value={
                            site.contractEndDate
                                ? new Date(
                                      site.contractEndDate
                                  ).toLocaleDateString()
                                : "-"
                        }

                    />

                </div>

                <div className="rounded-2xl border bg-white p-6">

                    <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">

                        <Clock3 size={20} />

                        Working Details

                    </h3>

                    <Info

                        label="Shift"

                        value={site.shiftPattern}

                    />

                    <Info

                        label="Working Hours"

                        value={`${site.workingHours?.start || "-"} - ${site.workingHours?.end || "-"}`}

                    />

                </div>

            </div>

            {/* Employees */}

            <div className="rounded-2xl border bg-white p-6">

                <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">

                    <Users size={20} />

                    Manpower

                </h3>

                <div className="grid gap-5 md:grid-cols-3">

                    <Info

                        label="Total Employees"

                        value={site.totalManpower || 0}

                    />

                    <Info

                        label="Active Employees"

                        value={site.activeEmployees || 0}

                    />

                    <Info

                        label="Remarks"

                        value={site.remarks || "-"}

                    />

                </div>

            </div>

            {/* Documents */}

            {site.documents?.length > 0 && (

                <div className="rounded-2xl border bg-white p-6">

                    <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">

                        <FileText size={20} />

                        Documents

                    </h3>

                    <div className="space-y-3">

                        {site.documents.map((doc, index) => (

                            <a

                                key={index}

                                href={doc.url}

                                target="_blank"

                                rel="noreferrer"

                                className="block rounded-xl border p-4 transition hover:bg-slate-50"

                            >

                                {doc.documentType || `Document ${index + 1}`}

                            </a>

                        ))}

                    </div>

                </div>

            )}

        </div>

    );

}

function Info({ label, value }) {

    return (

        <div className="mb-4">

            <p className="text-xs uppercase tracking-wide text-slate-500">

                {label}

            </p>

            <p className="mt-1 font-medium text-slate-800">

                {value || "-"}

            </p>

        </div>

    );

}