"use client";

import { useRouter } from "next/navigation";
import {
    Printer,
    Download,
    ArrowLeft,
} from "lucide-react";

export default function PrintActions({ payrollId }) {

    const router = useRouter();

    const handlePrint = () => {
        window.print();
    };

    const handleDownloadPdf = async () => {

        try {

            const token = localStorage.getItem("accessToken");

            const response = await fetch(

                `${process.env.NEXT_PUBLIC_API_URL}/payroll/${payrollId}/salary-slip/pdf`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }

            );

            if (!response.ok) {

                const error = await response.json();

                throw new Error(error.message);

            }

            const blob = await response.blob();

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;

            link.download = `Salary-Slip-${payrollId}.pdf`;

            document.body.appendChild(link);

            link.click();

            link.remove();

            window.URL.revokeObjectURL(url);

        }

        catch (err) {

            console.error(err);

            alert(err.message);

        }

    };

    return (

        <div
            className="
                print:hidden
                mb-8
                rounded-3xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
            "
        >

            <div
                className="
                    flex
                    flex-col
                    gap-6
                    lg:flex-row
                    lg:items-center
                    lg:justify-between
                "
            >

                {/* Left */}

                <div>

                    <div
                        className="
                            inline-flex
                            items-center
                            rounded-full
                            bg-blue-50
                            px-4
                            py-1.5
                            text-xs
                            font-semibold
                            uppercase
                            tracking-widest
                            text-[#0D3B8E]
                        "
                    >
                        Payroll
                    </div>

                    <h1
                        className="
                            mt-3
                            text-3xl
                            font-bold
                            text-slate-900
                        "
                    >
                        Salary Slip
                    </h1>

                    <p className="mt-2 text-slate-500">
                        View, print and download employee salary slip.
                    </p>

                </div>

                {/* Buttons */}

                <div className="flex flex-wrap gap-3">

                    <button
                        onClick={() => router.back()}
                        className="
                            inline-flex
                            h-12
                            items-center
                            gap-2
                            rounded-2xl
                            border
                            border-slate-200
                            bg-white
                            px-5
                            text-sm
                            font-semibold
                            text-slate-700
                            shadow-sm
                            transition-all
                            duration-300
                            hover:-translate-y-0.5
                            hover:border-[#0D3B8E]
                            hover:text-[#0D3B8E]
                            hover:shadow-md
                        "
                    >

                        <ArrowLeft size={18} />

                        Back

                    </button>

                    <button
                        onClick={handlePrint}
                        className="
                            inline-flex
                            h-12
                            items-center
                            gap-2
                            rounded-2xl
                            bg-[#0D3B8E]
                            px-6
                            text-sm
                            font-semibold
                            text-white
                            shadow-lg
                            transition-all
                            duration-300
                            hover:-translate-y-0.5
                            hover:bg-[#082F74]
                            hover:shadow-xl
                        "
                    >

                        <Printer size={18} />

                        Print

                    </button>

                    <button
                        onClick={handleDownloadPdf}
                        className="
                            inline-flex
                            h-12
                            items-center
                            gap-2
                            rounded-2xl
                            border
                            border-green-600
                            bg-green-600
                            px-6
                            text-sm
                            font-semibold
                            text-white
                            shadow-lg
                            transition-all
                            duration-300
                            hover:-translate-y-0.5
                            hover:bg-green-700
                            hover:shadow-xl
                        "
                    >

                        <Download size={18} />

                        Download PDF

                    </button>

                </div>

            </div>

        </div>

    );

}