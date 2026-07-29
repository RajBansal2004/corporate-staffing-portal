"use client";

import Link from "next/link";

import {
  ArrowLeft,
  Pencil,
  Trash2,
  Printer,
} from "lucide-react";

export default function EmployeeActions({
  employee,
  onDelete,
}) {

  return (

    <div className="flex items-center justify-between">

      <Link
        href="/admin/employees"
        className="inline-flex items-center gap-2 text-[#0D3B8E]"
      >

        <ArrowLeft size={18}/>

        Back

      </Link>

      <div className="flex gap-3">

        <button

          onClick={()=>window.print()}

          className="h-11 px-5 rounded-xl border"

        >

          <Printer size={18}/>

        </button>

        <Link

          href={`/admin/employees/${employee._id}/edit`}

          className="h-11 px-5 rounded-xl bg-[#0D3B8E] text-white inline-flex items-center gap-2"

        >

          <Pencil size={18}/>

          Edit

        </Link>

        <button

          onClick={onDelete}

          className="h-11 px-5 rounded-xl bg-red-600 text-white inline-flex items-center gap-2"

        >

          <Trash2 size={18}/>

          Delete

        </button>

      </div>

    </div>

  );

}