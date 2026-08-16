"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import PageHeader from "../../../../components/admin/common/PageHeader";
import LeadForm from "../../../../components/admin/leads/LeadForm";
import { getLead } from "../../../../services/lead.service";

export default function EditLeadPage() {

    const { id } = useParams();

    const [lead, setLead] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadLead();

    }, [id]);

    const loadLead = async () => {

        try {

            const res = await getLead(id);

            setLead(res.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="rounded-2xl border border-slate-200/70 bg-white p-10 text-center shadow-[0_2px_16px_rgba(15,23,42,0.04)]">

                Loading Lead...

            </div>

        );

    }

    return (

        <div className="space-y-6">

            <PageHeader
                title="Edit Lead"
                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin",
                    },
                    {
                        label: "CRM",
                        href: "/admin/crm",
                    },
                    {
                        label: "Leads",
                        href: "/admin/leads",
                    },
                    {
                        label: "Edit Lead",
                    },
                ]}
                showButton={false}
            />

            <LeadForm

                mode="edit"

                initialValues={lead}

            />

        </div>

    );

}