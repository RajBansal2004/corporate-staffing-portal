"use client";

import {
  User,
  Calendar,
  Droplets,
  Heart,
  Users,
} from "lucide-react";

export default function EmployeePersonalCard({
  employee,
}) {

  const Item = ({ icon, label, value }) => (

    <div className="flex items-start gap-4">

      <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] flex items-center justify-center text-[#0D3B8E]">

        {icon}

      </div>

      <div>

        <p className="text-sm text-slate-500">
          {label}
        </p>

        <p className="font-semibold text-[#111827] mt-1">
          {value || "-"}
        </p>

      </div>

    </div>

  );

  return (

    <div className="bg-white rounded-3xl border border-[#E8EEF7] shadow-sm">

      <div className="px-7 py-5 border-b">

        <h2 className="text-xl font-bold">

          Personal Information

        </h2>

      </div>

      <div className="p-7 space-y-6">

        <Item
          icon={<User size={18} />}
          label="Gender"
          value={employee.gender}
        />

        <Item
          icon={<Calendar size={18} />}
          label="Date of Birth"
          value={
            employee.dob
              ? new Date(employee.dob).toLocaleDateString("en-IN")
              : "-"
          }
        />

        <Item
          icon={<Droplets size={18} />}
          label="Blood Group"
          value={employee.bloodGroup}
        />

        <Item
          icon={<Heart size={18} />}
          label="Marital Status"
          value={employee.maritalStatus}
        />

        <Item
          icon={<Users size={18} />}
          label="Employee Type"
          value={employee.employeeType}
        />

      </div>

    </div>

  );

}