"use client";

import {
  Building2,
  User,
  CreditCard,
 BadgeCheck,
  Landmark,
} from "lucide-react";

export default function EmployeeBankCard({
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

          Bank Details

        </h2>

      </div>

      <div className="p-7 space-y-6">

        <Item

          icon={<Building2 size={18}/>}

          label="Bank Name"

          value={employee.bankName}

        />

        <Item

          icon={<User size={18}/>}

          label="Account Holder"

          value={employee.accountHolder}

        />

        <Item

          icon={<CreditCard size={18}/>}

          label="Account Number"

          value={employee.accountNumber}

        />

        <Item

          icon={<BadgeCheck size={18}/>}

          label="IFSC Code"

          value={employee.ifsc}

        />

        <Item

          icon={<Landmark size={18}/>}

          label="Branch"

          value={employee.bankBranch}

        />

      </div>

    </div>

  );

}