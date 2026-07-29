"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";

import {
    getSalarySlip,
    downloadSalarySlipPdf,
} from "../../../../services/payroll.service";

import EmployeeInfo from "../../../../components/admin/payroll/EmployeeInfo";
import AttendanceCard from "../../../../components/admin/payroll/AttendanceCard";
import SalaryTable from "../../../../components/admin/payroll/SalaryTable";
import SummaryCard from "../../../../components/admin/payroll/SummaryCard";
import PrintActions from "../../../../components/admin/payroll/PrintActions";

export default function EmployeeSalarySlipPage() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [salarySlip, setSalarySlip] = useState(null);

    useEffect(() => {

        if (id) {

            fetchSalarySlip();

        }

    }, [id]);

    async function fetchSalarySlip() {

        try {

            setLoading(true);

            const response = await getSalarySlip(id);
            setSalarySlip(response.data);

        } catch (error) {

            toast.error(

                error?.response?.data?.message ||

                "Unable to load salary slip."

            );

        } finally {

            setLoading(false);

        }

    }

    async function handleDownloadPdf() {

        try {

            const response = await downloadSalarySlipPdf(id);

            const blob = new Blob(

                [response.data],

                {

                    type: "application/pdf",

                }

            );

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;

            link.download = "SalarySlip.pdf";

            link.click();

            window.URL.revokeObjectURL(url);

        } catch {

            toast.error("Unable to download PDF.");

        }

    }

    if (loading) {

        return (

            <div className="animate-pulse space-y-5">

                <div className="h-8 bg-gray-200 rounded w-56"></div>

                <div className="h-96 bg-gray-200 rounded-2xl"></div>

            </div>

        );

    }

    if (!salarySlip) {

        return (

            <div className="bg-white rounded-2xl p-12 text-center">

                Salary Slip Not Found

            </div>

        );

    }

    return (

        <div className="space-y-6">

            {/* Header */}

            <div className="">

                <PrintActions

                       payrollId={salarySlip?.payroll?._id}

                />

            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6 space-y-6">

                <EmployeeInfo

                    payroll={salarySlip.payroll}

                />

              <AttendanceCard payroll={salarySlip.payroll} />

                <SalaryTable

                    earnings={salarySlip.earnings}

                    deductions={salarySlip.deductions}

                    employerContribution={salarySlip.employerContribution}

                />

                <SummaryCard

                    payroll={salarySlip.payroll}

                />

            </div>

        </div>

    );

}