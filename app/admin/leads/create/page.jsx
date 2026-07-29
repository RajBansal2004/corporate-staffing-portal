"use client";

import PageHeader from "../../../components/admin/common/PageHeader";
import LeadForm from "../../../components/admin/leads/LeadForm";

export default function CreateLeadPage() {

    return (

        <div className="space-y-6">

            <PageHeader
                title="Create Lead"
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
                        label: "Create Lead",
                    },
                ]}
                showButton={false}
            />

            <LeadForm mode="create" />

        </div>

    );

}