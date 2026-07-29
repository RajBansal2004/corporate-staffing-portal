"use client";

import {
  Phone,
  Smartphone,
  Mail,
  MapPin,
  Home,
} from "lucide-react";

export default function EmployeeContactCard({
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

        <p className="font-semibold text-[#111827] mt-1 break-all">
          {value || "-"}
        </p>

      </div>

    </div>

  );

  return (

    <div className="bg-white rounded-3xl border border-[#E8EEF7] shadow-sm">

      <div className="px-7 py-5 border-b">

        <h2 className="text-xl font-bold">

          Contact Information

        </h2>

      </div>

      <div className="p-7 space-y-6">

        <Item

          icon={<Phone size={18} />}

          label="Mobile"

          value={employee.mobile}

        />

        <Item

          icon={<Smartphone size={18} />}

          label="Alternate Mobile"

          value={employee.alternateMobile}

        />

        <Item

          icon={<Mail size={18} />}

          label="Emergency Contact"

          value={employee.emergencyContact}

        />

        <Item

          icon={<MapPin size={18} />}

          label="Current Address"

          value={employee.currentAddress}

        />

        <Item

          icon={<Home size={18} />}

          label="Permanent Address"

          value={employee.permanentAddress}

        />

      </div>

    </div>

  );

}