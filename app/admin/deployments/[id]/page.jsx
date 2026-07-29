"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
    ArrowLeft,
    Building2,
    User,
    CalendarDays,
    BriefcaseBusiness,
    Clock3,
    IndianRupee,
    MapPin,
    ShieldCheck,
    Phone,
    FileText,
    Download,
} from "lucide-react";

import { toast } from "sonner";

import { getDeployment } from "../../../services/deployment.service";

export default function DeploymentDetailsPage() {

    const { id } = useParams();

    const [deployment, setDeployment] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadDeployment();

    }, []);

    async function loadDeployment() {

        try {

            const res = await getDeployment(id);

            setDeployment(res.data);

        } catch {

            toast.error("Unable to load deployment.");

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

    if (!deployment) {

        return (

            <div className="text-center py-20">

                Deployment Not Found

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

                        className="flex h-10 w-10 items-center justify-center rounded-xl border"

                    >

                        <ArrowLeft size={18} />

                    </Link>

                    <div>

                        <h1 className="text-3xl font-bold">

                            Deployment Details

                        </h1>

                        <p className="text-slate-500">

                            {deployment.deploymentNo}

                        </p>

                    </div>

                </div>

            </div>

            {/* Employee */}

            <div className="rounded-3xl border bg-white p-7">

                <h2 className="mb-6 text-xl font-bold">

                    Employee Information

                </h2>

                <div className="grid gap-6 md:grid-cols-3">

                    <Info

                        icon={<User size={18} />}

                        label="Employee"

                        value={`${deployment.employee?.firstName || ""} ${deployment.employee?.lastName || ""}`}

                    />

                    <Info

                        icon={<BriefcaseBusiness size={18} />}

                        label="Designation"

                        value={deployment.designation}

                    />

                    <Info

                        icon={<Building2 size={18} />}

                        label="Department"

                        value={deployment.department}

                    />

                </div>

            </div>

            {/* Client */}

            <div className="rounded-3xl border bg-white p-7">

                <h2 className="mb-6 text-xl font-bold">

                    Client & Site

                </h2>

                <div className="grid gap-6 md:grid-cols-2">

                    <Info

                        icon={<Building2 size={18} />}

                        label="Client"

                        value={deployment.client?.companyName}

                    />

                    <Info

                        icon={<MapPin size={18} />}

                        label="Site"

                        value={deployment.site?.siteName}

                    />

                </div>

            </div>

            {/* Contract */}

            <div className="rounded-3xl border bg-white p-7">

                <h2 className="mb-6 text-xl font-bold">

                    Contract Information

                </h2>

                <div className="grid gap-6 md:grid-cols-3">

                    <Info

                        icon={<CalendarDays size={18} />}

                        label="Deployment"

                        value={new Date(deployment.deploymentDate).toLocaleDateString()}

                    />

                    <Info

                        icon={<CalendarDays size={18} />}

                        label="Contract Start"

                        value={deployment.contractStartDate
                            ? new Date(deployment.contractStartDate).toLocaleDateString()
                            : "-"}

                    />

                    <Info

                        icon={<CalendarDays size={18} />}

                        label="Contract End"

                        value={deployment.contractEndDate
                            ? new Date(deployment.contractEndDate).toLocaleDateString()
                            : "-"}

                    />

                </div>

            </div>

            {/* Salary */}

            <div className="rounded-3xl border bg-white p-7">

                <h2 className="mb-6 text-xl font-bold">

                    Salary & Attendance

                </h2>

                <div className="grid gap-6 md:grid-cols-4">

                    <Info

                        icon={<IndianRupee size={18} />}

                        label="Salary"

                        value={`₹ ${deployment.salary}`}

                    />

                    <Info

                        icon={<Clock3 size={18} />}

                        label="Shift"

                        value={deployment.shift}

                    />

                    <Info

                        icon={<ShieldCheck size={18} />}

                        label="Attendance"

                        value={deployment.attendanceMode}

                    />

                    <Info

                        icon={<Phone size={18} />}

                        label="Supervisor"

                        value={deployment.supervisorName || "-"}

                    />

                </div>

            </div>

            {/* Documents */}

            {

                deployment.documents?.length > 0 && (

                    <div className="rounded-3xl border bg-white p-7">

                        <h2 className="mb-6 text-xl font-bold">

                            Documents

                        </h2>

                        <div className="space-y-3">

                            {

                                deployment.documents.map((doc, index) => (

                                    <div

                                        key={index}

                                        className="flex items-center justify-between rounded-xl border p-4"

                                    >

                                        <div className="flex items-center gap-3">

                                            <FileText size={18} />

                                            {doc.documentType}

                                        </div>

                                        <a

                                            href={doc.url}

                                            target="_blank"

                                            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2"

                                        >

                                            <Download size={16} />

                                            Download

                                        </a>

                                    </div>

                                ))

                            }

                        </div>

                    </div>

                )

            }

            {/* Transfer History */}

            {

                deployment.transferHistory?.length > 0 && (

                    <div className="rounded-3xl border bg-white p-7">

                        <h2 className="mb-6 text-xl font-bold">

                            Transfer History

                        </h2>

                        <div className="space-y-4">

                            {

                                deployment.transferHistory.map((item, index) => (

                                    <div

                                        key={index}

                                        className="rounded-xl border p-5"

                                    >

                                        <p>

                                            <strong>

                                                From:

                                            </strong>

                                            {" "}

                                            {item.fromSite?.siteName}

                                        </p>

                                        <p>

                                            <strong>

                                                To:

                                            </strong>

                                            {" "}

                                            {item.toSite?.siteName}

                                        </p>

                                        <p>

                                            <strong>

                                                Date:

                                            </strong>

                                            {" "}

                                            {

                                                new Date(item.transferDate)

                                                    .toLocaleDateString()

                                            }

                                        </p>

                                        <p>

                                            <strong>

                                                Reason:

                                            </strong>

                                            {" "}

                                            {item.reason}

                                        </p>

                                    </div>

                                ))

                            }

                        </div>

                    </div>

                )

            }

        </div>

    );

}

function Info({

    icon,

    label,

    value,

}) {

    return (

        <div className="flex gap-3">

            <div className="mt-1 text-[#0D3B8E]">

                {icon}

            </div>

            <div>

                <p className="text-xs text-slate-500">

                    {label}

                </p>

                <p className="font-semibold text-slate-800">

                    {value || "-"}

                </p>

            </div>

        </div>

    );

}