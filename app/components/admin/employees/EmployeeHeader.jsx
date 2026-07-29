"use client";

import {
  Mail,
  Phone,
  Building2,
  Briefcase,
  Calendar,
  BadgeCheck,
} from "lucide-react";

import StatusBadge from "../common/StatusBadge";

export default function EmployeeHeader({ employee }) {
  const joinDate = employee.joiningDate
    ? new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }).format(new Date(employee.joiningDate))
    : "-";

  return (
    <div className="bg-white rounded-3xl border border-[#E8EEF7] shadow-sm overflow-hidden">

      {/* Top Blue Header */}

      <div className="h-32 bg-gradient-to-r from-[#0D3B8E] via-[#1656c1] to-[#1b74e8]" />

      {/* Content */}

      <div className="px-8 pb-8 relative">

        {/* Avatar */}

        <div className="-mt-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

          <div className="flex items-end gap-5">

            <div className="w-32 h-32 rounded-3xl bg-white shadow-xl border-4 border-white overflow-hidden">

              {employee.profileImage ? (
                <img
                  src={employee.profileImage}
                  alt={employee.user?.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-blue-100 text-[#0D3B8E] text-5xl font-bold">
                  {employee.user?.name?.charAt(0)}
                </div>
              )}

            </div>

            <div>

              <h1 className="text-3xl font-bold text-[#111827]">
                {employee.user?.name}
              </h1>

              <p className="text-slate-500 mt-2">
                {employee.designation}
              </p>

              <p className="text-[#0D3B8E] font-medium">
                {employee.department}
              </p>

            </div>

          </div>

          <StatusBadge status={employee.status} />

        </div>

        {/* Info */}

        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-5 mt-10">

          <InfoItem
            icon={<BadgeCheck size={18} />}
            title="Employee Code"
            value={employee.employeeCode}
          />

          <InfoItem
            icon={<Mail size={18} />}
            title="Email"
            value={employee.user?.email}
          />

          <InfoItem
            icon={<Phone size={18} />}
            title="Mobile"
            value={employee.user?.mobile}
          />

          <InfoItem
            icon={<Building2 size={18} />}
            title="Branch"
            value={employee.branch || "-"}
          />

          <InfoItem
            icon={<Briefcase size={18} />}
            title="Designation"
            value={employee.designation || "-"}
          />

          <InfoItem
            icon={<Calendar size={18} />}
            title="Joining Date"
            value={joinDate}
          />

        </div>

      </div>

    </div>
  );
}

function InfoItem({ icon, title, value }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-[#EDF2F7] p-5">

      <div className="w-11 h-11 rounded-xl bg-[#EEF4FF] flex items-center justify-center text-[#0D3B8E]">
        {icon}
      </div>

      <div>

        <p className="text-sm text-slate-500">
          {title}
        </p>

        <p className="font-semibold text-[#111827] mt-1">
          {value || "-"}
        </p>

      </div>

    </div>
  );
}