    "use client";

import {
  Building2,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

import StatusBadge from "../common/StatusBadge";
import ActionButtons from "../common/ActionButtons";

export default function BranchRow({

  branch,

  onView,

  onEdit,

  onDelete,

}) {

  return (

    <tr className="border-b hover:bg-slate-50 transition">

      {/* Branch */}

      <td className="px-6 py-5">

        <div className="flex items-center gap-3">

          <div
            className="
            h-11
            w-11
            rounded-xl
            bg-blue-100
            flex
            items-center
            justify-center
            "
          >

            <Building2
              size={20}
              className="text-[#0D3B8E]"
            />

          </div>

          <div>

            <div className="font-semibold">

              {branch.branchName}

            </div>

            <div className="text-xs text-gray-500">

              {branch.branchCode}

            </div>

          </div>

        </div>

      </td>

      {/* Type */}

      <td className="px-6 py-5">

        {branch.branchType}

      </td>

      {/* Contact */}

      <td className="px-6 py-5">

        <div className="space-y-1">

          <div className="flex items-center gap-2">

            <Phone size={14} />

            {branch.phone || "-"}

          </div>

          <div className="flex items-center gap-2">

            <Mail size={14} />

            {branch.email || "-"}

          </div>

        </div>

      </td>

      {/* City */}

      <td className="px-6 py-5">

        <div className="flex items-center gap-2">

          <MapPin size={15} />

          {branch.city || "-"}

        </div>

      </td>

      {/* Status */}

      <td className="px-6 py-5">

        <StatusBadge

          status={branch.status}

        />

      </td>

      {/* Actions */}

      <td className="px-6 py-5">

        <ActionButtons

          entity="Branch"

          showView

          onView={() => onView(branch)}

          onEdit={() => onEdit(branch)}

          onDelete={() => onDelete(branch._id)}

        />

      </td>

    </tr>

  );

}
