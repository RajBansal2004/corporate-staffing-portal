"use client";

import {
  Mail,
  Phone,
  Star,
} from "lucide-react";

import ActionButtons from "../../common/ActionButtons";

export default function ContactRow({
  contact,
  onEdit,
  onDelete,
}) {
  const initials = (contact.name || "?")
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <tr className="border-b border-slate-100 transition hover:bg-slate-50">

      {/* Name */}

      <td className="whitespace-nowrap px-6 py-5">
        <div className="flex items-center gap-4">

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-semibold text-[#0D3B8E]">
            {initials}
          </div>

          <div>
            <div className="flex items-center gap-2">

              <h4 className="font-semibold text-slate-800">
                {contact.name}
              </h4>

              {contact.isPrimary && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-[11px] font-semibold text-green-700">
                  <Star size={10} fill="currentColor" />
                  Primary
                </span>
              )}
            </div>
          </div>

        </div>
      </td>

      {/* Designation */}

      <td className="whitespace-nowrap px-6 py-5 text-slate-700">
        {contact.designation || "-"}
      </td>

      {/* Department */}

      <td className="whitespace-nowrap px-6 py-5 text-slate-700">
        {contact.department || "-"}
      </td>

      {/* Phone */}

      <td className="whitespace-nowrap px-6 py-5">
        <div className="flex items-center gap-2">
          <Phone size={15} className="text-slate-400" />
          <span>{contact.mobile || "-"}</span>
        </div>
      </td>

      {/* Email */}

      <td className="px-6 py-5">
        <div className="flex items-center gap-2">
          <Mail size={15} className="text-slate-400 flex-shrink-0" />

          <span className="max-w-[220px] truncate">
            {contact.email || "-"}
          </span>
        </div>
      </td>

      {/* Status */}

      <td className="px-6 py-5 text-center">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            contact.status
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {contact.status ? "Active" : "Inactive"}
        </span>
      </td>

      {/* Action */}

      <td className="px-6 py-5 text-center">
        <ActionButtons
          entity="Contact"
          showView={false}
          editLink="#"
          onEdit={() => onEdit(contact)}
          onDelete={() => {
            if (window.confirm("Delete this contact?")) {
              onDelete(contact._id);
            }
          }}
        />
      </td>

    </tr>
  );
}