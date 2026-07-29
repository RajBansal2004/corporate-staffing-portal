"use client";

import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Users,
} from "lucide-react";

import ActionButtons from "../../common/ActionButtons";

export default function SiteRow({
  site,
  onEdit,
  onDelete,
}) {
  return (
    <tr className="border-b border-slate-100 transition-colors hover:bg-slate-50">

      {/* Site */}

      <td className="min-w-[280px] px-5 py-5 align-top">

        <div className="flex items-start gap-3">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#0D3B8E]">
            <Building2 size={20} />
          </div>

          <div className="min-w-0 flex-1">

            <h4 className="truncate text-sm font-semibold text-slate-800">
              {site.siteName}
            </h4>

            <p className="mt-1 text-xs font-medium text-slate-500">
              {site.siteCode}
            </p>

            <p
              className="mt-2 line-clamp-2 text-xs text-slate-500"
              title={site.address}
            >
              {site.address || "-"}
            </p>

          </div>

        </div>

      </td>

      {/* Contact */}

      <td className="min-w-[230px] px-5 py-5 align-top">

        <div className="space-y-2">

          <div className="font-medium text-slate-800">
            {site.contactPerson || "-"}
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-600">

            <Phone size={14} />

            <span>{site.contactNumber || "-"}</span>

          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">

            <Mail size={14} />

            <span
              className="truncate"
              title={site.email}
            >
              {site.email || "-"}
            </span>

          </div>

        </div>

      </td>

      {/* Location */}

      <td className="min-w-[220px] px-5 py-5 align-top">

        <div className="flex gap-2">

          <MapPin
            size={16}
            className="mt-1 shrink-0 text-slate-400"
          />

          <div className="min-w-0">

            <div className="font-medium text-slate-800">
              {site.city || "-"}
            </div>

            <div className="text-sm text-slate-500">
              {site.state || "-"}
            </div>

            <div className="text-xs text-slate-400">
              {site.country || "India"}
            </div>

            {site.pincode && (
              <div className="mt-1 text-xs text-slate-400">
                PIN : {site.pincode}
              </div>
            )}

          </div>

        </div>

      </td>

      {/* Shift */}

      <td className="px-5 py-5 text-center align-middle">

        <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 whitespace-nowrap">

          {site.shiftPattern}

        </span>

      </td>

      {/* Total Manpower */}

      <td className="px-5 py-5 text-center align-middle">

        <div className="inline-flex items-center gap-2">

          <Users
            size={15}
            className="text-slate-400"
          />

          <span className="font-semibold text-slate-800">
            {site.totalManpower ?? 0}
          </span>

        </div>

      </td>

      {/* Active */}

      <td className="px-5 py-5 text-center align-middle">

        <span className="font-semibold text-green-600">
          {site.activeEmployees ?? 0}
        </span>

      </td>

      {/* Status */}

      <td className="px-5 py-5 text-center align-middle">

        <span
          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold
            ${
              site.status === "Active"
                ? "bg-green-100 text-green-700"
                : site.status === "Inactive"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
        >
          {site.status}
        </span>

      </td>

      {/* Action */}

      <td className="px-5 py-5 text-center align-middle">

        <ActionButtons
          entity="Site"
          showView={false}
          editLink="#"
          onEdit={() => onEdit(site)}
          onDelete={() => {
            if (window.confirm("Delete this site?")) {
              onDelete(site._id);
            }
          }}
        />

      </td>

    </tr>
  );
}