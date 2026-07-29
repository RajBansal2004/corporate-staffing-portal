"use client";

import { WalletCards } from "lucide-react";

export default function EmptyPayroll() {

    return (

        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">

            <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto">

                <WalletCards

                    size={40}

                    className="text-blue-600"

                />

            </div>

            <h2 className="mt-6 text-xl font-semibold text-gray-900">

                No Payroll Found

            </h2>

            <p className="mt-2 text-gray-500 max-w-md mx-auto">

                Your payroll history will appear here once your salary
                is processed by the HR department.

            </p>

        </div>

    );

}