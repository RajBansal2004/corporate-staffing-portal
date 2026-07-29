"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
    Loader2,
    AlertCircle,
    FileText,
} from "lucide-react";

import SalarySlipCard from "../../../../components/admin/payroll/SalarySlipCard";
import { getSalarySlip } from "../../../../services/payroll.service";

export default function SalarySlipPage() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);
    const [salarySlip, setSalarySlip] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {

        if (id) {
            fetchSalarySlip();
        }

    }, [id]);

    async function fetchSalarySlip() {

        try {

            setLoading(true);
            setError("");

            const response = await getSalarySlip(id);

            setSalarySlip(response.data);

        }

        catch (err) {

            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load salary slip."
            );

        }

        finally {

            setLoading(false);

        }

    }

    // -------------------------
    // Loading
    // -------------------------

    if (loading) {

        return (

            <div className="flex min-h-screen items-center justify-center bg-[#F5F7FB]">

                <div className="flex flex-col items-center">

                    <Loader2
                        size={42}
                        className="animate-spin text-[#0D3B8E]"
                    />

                    <p className="mt-5 text-base font-medium text-slate-600">

                        Loading Salary Slip...

                    </p>

                </div>

            </div>

        );

    }

    // -------------------------
    // Error
    // -------------------------

    if (error) {

        return (

            <div className="flex min-h-screen items-center justify-center bg-[#F5F7FB] p-6">

                <div className="w-full max-w-md rounded-3xl border border-red-200 bg-white p-8 text-center shadow-lg">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">

                        <AlertCircle
                            size={34}
                            className="text-red-600"
                        />

                    </div>

                    <h2 className="mt-5 text-xl font-bold text-slate-800">

                        Unable to Load Salary Slip

                    </h2>

                    <p className="mt-3 text-sm text-slate-500">

                        {error}

                    </p>

                    <button
                        onClick={fetchSalarySlip}
                        className="
                            mt-7
                            rounded-xl
                            bg-[#0D3B8E]
                            px-6
                            py-3
                            text-sm
                            font-semibold
                            text-white
                            transition
                            hover:bg-[#082F74]
                        "
                    >

                        Try Again

                    </button>

                </div>

            </div>

        );

    }

    // -------------------------
    // No Data
    // -------------------------

    if (!salarySlip) {

        return (

            <div className="flex min-h-screen items-center justify-center bg-[#F5F7FB]">

                <div className="text-center">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">

                        <FileText
                            size={40}
                            className="text-[#0D3B8E]"
                        />

                    </div>

                    <h2 className="mt-5 text-xl font-bold text-slate-700">

                        Salary Slip Not Found

                    </h2>

                    <p className="mt-2 text-sm text-slate-500">

                        The requested salary slip could not be found.

                    </p>

                </div>

            </div>

        );

    }

    // -------------------------
    // Page
    // -------------------------

    return (

        <div className="min-h-screen bg-[#F5F7FB]">

            <div className="mx-auto max-w-8xl">

                <SalarySlipCard
                    data={salarySlip}
                />

            </div>

        </div>

    );

}