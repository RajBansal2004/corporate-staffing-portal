"use client";

import EmployeeForm from "../../../components/admin/employees/EmployeeForm";
import Link from "next/link";
import {
  ChevronRight,
  Home,
  ArrowLeft,
} from "lucide-react";

export default function CreateEmployeePage() {
  return (
    <div className="space-y-6">

      {/* Header */}

      <div
        className="
        flex
        flex-col
        lg:flex-row
        lg:items-center
        lg:justify-between
        gap-5
        "
      >
        {/* Left */}

        <div>

          <h1
            className="
            text-[30px]
            md:text-[34px]
            font-bold
            text-[#0D3B8E]
            "
          >
            Add Employee
          </h1>

          <div
            className="
            flex
            items-center
            flex-wrap
            gap-2
            mt-2
            text-sm
            "
          >
            <Home
              size={15}
              className="text-[#94A3B8]"
            />

            <Link
              href="/admin/dashboard"
              className="text-[#64748B] hover:text-[#0D3B8E]"
            >
              Dashboard
            </Link>

            <ChevronRight
              size={15}
              className="text-[#CBD5E1]"
            />

            <Link
              href="/admin/employees"
              className="text-[#64748B] hover:text-[#0D3B8E]"
            >
              Employees
            </Link>

            <ChevronRight
              size={15}
              className="text-[#CBD5E1]"
            />

            <span className="font-medium text-[#0D3B8E]">
              Add Employee
            </span>

          </div>

        </div>

        {/* Right */}

        <Link
          href="/admin/employees"
          className="
          inline-flex
          items-center
          gap-2

          h-11
          px-5

          rounded-xl

          border
          border-[#D0D5DD]

          bg-white

          text-[#344054]

          hover:bg-[#F8FAFC]

          transition-all
          "
        >
          <ArrowLeft size={18} />

          Back to Employees

        </Link>

      </div>

      {/* Form */}

      <EmployeeForm />

    </div>
  );
}