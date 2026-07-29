"use client";

import {
  IndianRupee,
  Wallet,
  CreditCard,
  Shield,
  BadgeDollarSign,
  CalendarDays,
} from "lucide-react";

export default function EmployeeSalaryCard({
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

          Salary Information

        </h2>

      </div>

      <div className="p-7 space-y-6">

        <Item
          icon={<IndianRupee size={18} />}
          label="Basic Salary"
          value={`₹ ${employee.basicSalary || 0}`}
        />

        <Item
          icon={<Wallet size={18} />}
          label="Gross Salary"
          value={`₹ ${employee.grossSalary || 0}`}
        />

        <Item
          icon={<CreditCard size={18} />}
          label="PF Number"
          value={employee.pfNumber}
        />

        <Item
          icon={<Shield size={18} />}
          label="ESIC Number"
          value={employee.esicNumber}
        />

        <Item
          icon={<BadgeDollarSign size={18} />}
          label="UAN Number"
          value={employee.uanNumber}
        />

        <Item
          icon={<CalendarDays size={18} />}
          label="Salary Cycle"
          value={employee.salaryCycle}
        />

      </div>

    </div>

  );

}