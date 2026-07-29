"use client";

import Image from "next/image";

import ActionButtons from "../common/ActionButtons";
import StatusBadge from "../common/StatusBadge";

export default function ClientRow({
  client,
  onDelete,
}) {
  return (
    <tr className="border-b border-slate-100 transition hover:bg-slate-50">

      {/* Company */}

      <td className="w-[280px] px-6 py-5 align-middle">

        <div className="flex items-center gap-4">

          <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-xl border border-slate-200">

            {client.companyLogo?.url ? (

              <Image
                src={client.companyLogo.url}
                alt={client.companyName}
                width={48}
                height={48}
                className="h-full w-full object-cover"
              />

            ) : (

              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-bold text-white">

                {client.companyName
                  ?.split(" ")
                  .slice(0, 2)
                  .map(word => word.charAt(0).toUpperCase())
                  .join("")}

              </div>

            )}

          </div>

          <div className="min-w-0 flex-1">

            <h4
              className="truncate font-semibold text-slate-800"
              title={client.companyName}
            >
              {client.companyName}
            </h4>

            <p
              className="truncate text-xs text-slate-500"
              title={client.email}
            >
              {client.email}
            </p>

          </div>

        </div>

      </td>

      {/* Client Code */}

      <td className="w-[140px] px-6 py-5 align-middle">

        <span
          className="block truncate font-semibold text-[#0D3B8E]"
          title={client.clientCode}
        >
          {client.clientCode}
        </span>

      </td>

      {/* Contact */}

      <td className="w-[240px] px-6 py-5 align-middle">

        <div className="min-w-0">

          <p
            className="truncate font-medium"
            title={client.phone}
          >
            {client.phone}
          </p>

          <p
            className="truncate text-xs text-slate-500"
            title={client.alternatePhone}
          >
            {client.alternatePhone || "-"}
          </p>

        </div>

      </td>

      {/* City */}

      <td
        className="w-[180px] px-6 py-5 align-middle"
        title={client.city}
      >
        <span className="block truncate">
          {client.city || "-"}
        </span>
      </td>

      {/* Industry */}

      <td
        className="w-[220px] px-6 py-5 align-middle"
        title={client.industry}
      >
        <span className="block truncate">
          {client.industry || "-"}
        </span>
      </td>

      {/* Status */}

      <td className="w-[140px] px-6 py-5 text-center align-middle">

        <StatusBadge status={client.status} />

      </td>

      {/* Actions */}

      <td className="w-[180px] px-6 py-5 text-center align-middle">

        <div className="flex items-center justify-center whitespace-nowrap">

          <ActionButtons
            entity="Client"
            viewLink={`/admin/clients/${client._id}`}
            editLink={`/admin/clients/${client._id}/edit`}
            onDelete={() => onDelete(client._id)}
          />

        </div>

      </td>

    </tr>
  );
}