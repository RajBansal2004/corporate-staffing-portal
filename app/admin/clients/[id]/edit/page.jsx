"use client";

import { useParams } from "next/navigation";

import ClientForm from "../../../../components/admin/clients/ClientForm";
import PageHeader from "../../../../components/admin/common/PageHeader";

export default function EditClientPage() {

  const { id } = useParams();

  return (

    <div className="space-y-6">

      <PageHeader
        title="Edit Client"
        description="Update client company information."
        backLink="/admin/clients"
      />

      <ClientForm

        mode="edit"

        clientId={id}

      />

    </div>

  );

}