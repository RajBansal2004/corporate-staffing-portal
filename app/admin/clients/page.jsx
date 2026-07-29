"use client";

import PageHeader from "../../components/admin/common/PageHeader";
import DataFilters from "../../components/admin/common/DataFilters";
import ClientTable from "../../components/admin/clients/ClientTable";

import useClients from "../../hooks/useClients";

export default function ClientsPage() {

  const {

    clients,

    loading,

    page,

    limit,

    total,

    totalPages,

    search,

    status,

    city,

    setSearch,

    setStatus,

    setCity,

    setPage,

    removeClient,

  } = useClients();

  return (

    <div className="space-y-6">

      <PageHeader

        title="Clients"

        breadcrumb={[

          {

            label: "Dashboard",

            href: "/admin/dashboard",

          },

          {

            label: "Clients",

          },

        ]}

        buttonText="Add Client"

        buttonLink="/admin/clients/create"

      />

      <DataFilters

        searchPlaceholder="Search Client..."

        searchValue={search}

        onSearch={setSearch}

        filters={[

          {

            placeholder: "Status",

            value: status,

            onChange: setStatus,

            options: [

              "Active",

              "Inactive",

              "Blocked",

            ],

          },

          {

            placeholder: "City",

            value: city,

            onChange: setCity,

            options: [

              "Bhopal",

              "Indore",

              "Delhi",

              "Noida",

              "Mumbai",

            ],

          },

        ]}

      />

      <ClientTable

        clients={clients}

        loading={loading}

        page={page}

        limit={limit}

        total={total}

        totalPages={totalPages}

        onPageChange={setPage}

        onDelete={removeClient}

      />

    </div>

  );

}