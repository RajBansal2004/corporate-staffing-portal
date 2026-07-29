"use client";

import ClientForm from "../../../components/admin/clients/ClientForm";
import PageHeader from "../../../components/admin/common/PageHeader";

export default function CreateClientPage() {

  return (

    <div className="space-y-6">

      <PageHeader
        title="Create Client"
         breadcrumb={[

          {

            label: "Dashboard",

            href: "/admin/dashboard",

          },

          {

            label: "Clients",

          },
           {

            label: "Create",

          },

        ]}
        description="Add a new client company to your organization."
        backLink="/admin/clients"
        showButton={false}
      />

      <ClientForm mode="create" />

    </div>

  );

}