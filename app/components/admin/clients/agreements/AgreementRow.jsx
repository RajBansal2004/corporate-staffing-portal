"use client";

import Link from "next/link";
import {
  CalendarDays,
  Download,
  RefreshCw,
  FileText,
} from "lucide-react";

import ActionButtons from "../../common/ActionButtons";

export default function AgreementRow({
  agreement,
  onEdit,
  onRenew,
  onDelete,
}) {
  const isExpired =
    agreement.expiryDate &&
    new Date(agreement.expiryDate) < new Date();

  return (
    <tr className="transition-colors hover:bg-slate-50">

      {/* Agreement */}

      <td className="px-6 py-5 align-middle">

        <div className="min-w-[220px]">

          <div className="flex items-center gap-2">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">

              <FileText
                size={18}
                className="text-[#0D3B8E]"
              />

            </div>

            <div>

              <h4 className="font-semibold text-slate-800">

                {agreement.agreementNumber}

              </h4>

              <p className="mt-1 text-xs text-slate-500">

                {agreement.paymentTerms || "No Payment Terms"}

              </p>

            </div>

          </div>

        </div>

      </td>

      {/* Agreement Date */}

      <td className="whitespace-nowrap px-6 py-5 align-middle">

        <div className="flex items-center gap-2">

          <CalendarDays
            size={15}
            className="text-slate-400"
          />

          <span className="text-sm">

            {agreement.agreementDate
              ? new Date(
                  agreement.agreementDate
                ).toLocaleDateString()
              : "-"}

          </span>

        </div>

      </td>

      {/* Expiry */}

      <td className="whitespace-nowrap px-6 py-5 align-middle">

        <div className="flex items-center gap-2">

          <CalendarDays
            size={15}
            className={
              isExpired
                ? "text-red-500"
                : "text-slate-400"
            }
          />

          <span
            className={`text-sm ${
              isExpired
                ? "font-semibold text-red-600"
                : "text-slate-700"
            }`}
          >

            {agreement.expiryDate
              ? new Date(
                  agreement.expiryDate
                ).toLocaleDateString()
              : "-"}

          </span>

        </div>

      </td>

      {/* Billing */}

      <td className="px-6 py-5 align-middle">

        <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">

          {agreement.billingCycle}

        </span>

      </td>

      {/* Status */}

      <td className="px-6 py-5 text-center align-middle">

        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            isExpired
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700"
          }`}
        >

          {isExpired ? "Expired" : "Active"}

        </span>

      </td>

      {/* Document */}

      <td className="px-6 py-5 text-center align-middle">

        {agreement.document?.url ? (

          <Link
            href={agreement.document.url}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm transition hover:bg-slate-100"
          >

            <Download size={15} />

            PDF

          </Link>

        ) : (

          <span className="text-sm text-slate-400">

            No File

          </span>

        )}

      </td>

      {/* Actions */}

      <td className="px-6 py-5 text-center align-middle">

        <div className="flex items-center justify-center gap-2">

          <button
            type="button"
            onClick={() => onRenew(agreement)}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-[#0D3B8E] transition hover:bg-blue-200"
            title="Renew Agreement"
          >

            <RefreshCw size={16} />

          </button>

          <ActionButtons
            entity="Agreement"
            showView={false}
            editLink="#"
            onEdit={() => onEdit(agreement)}
            onDelete={() => onDelete(agreement._id)}
          />

        </div>

      </td>

    </tr>
  );
}