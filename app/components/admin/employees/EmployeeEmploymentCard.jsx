"use client";

import {
  Building2,
  Briefcase,
  UserCheck,
  Users,
  Clock3,
  MapPin,
  Calendar,
} from "lucide-react";

export default function EmployeeEmploymentCard({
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

          Employment Information

        </h2>

      </div>

      <div className="p-7 space-y-6">

        <Item
          icon={<Building2 size={18} />}
          label="Department"
          value={employee.department}
        />

        <Item
          icon={<Briefcase size={18} />}
          label="Designation"
          value={employee.designation}
        />

        <Item
          icon={<Users size={18} />}
          label="Branch"
          value={employee.branch}
        />

        <Item
          icon={<UserCheck size={18} />}
          label="Reporting Manager"
          value={employee.reportingManager}
        />

        <Item
          icon={<Clock3 size={18} />}
          label="Shift"
          value={employee.shift}
        />

        <Item
          icon={<MapPin size={18} />}
          label="Work Location"
          value={employee.workLocation}
        />

        <Item
          icon={<Calendar size={18} />}
          label="Joining Date"
          value={
            employee.joiningDate
              ? new Intl.DateTimeFormat("en-IN").format(
                  new Date(employee.joiningDate)
                )
              : "-"
          }
        />

      </div>

    </div>

  );

}