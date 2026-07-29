"use client";

import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";

import { ArrowLeft, IndianRupee } from "lucide-react";

import useEmployeeSalary from "../../../../hooks/useEmployeeSalary";
import { toast } from "sonner";

export default function EmployeeSalaryForm() {

    const {

        employees,

        structures,

        assignSalary,

        loading,

    } = useEmployeeSalary();

    const {

        register,

        handleSubmit,

        watch,

        reset,

    } = useForm({

        defaultValues: {

            employee: "",

            salaryStructure: "",

            effectiveFrom: new Date().toISOString().split("T")[0],

            remarks: "",

        },

    });

    const selectedStructure = watch("salaryStructure");

    const [structure, setStructure] = useState(null);

    useEffect(() => {

        if (!selectedStructure) {

            setStructure(null);

            return;

        }

        const item = structures.find(

            (x) => x._id === selectedStructure

        );

        setStructure(item || null);
        console.log("Structures =>", structures);
    }, [selectedStructure, structures]);

   const onSubmit = async (values) => {

    if (!values.employee) {
        toast.error("Please select an employee.");
        return;
    }

    if (!values.salaryStructure) {
        toast.error("Please select a salary structure.");
        return;
    }

    try {

        await assignSalary(values);

        toast.success("Salary assigned successfully.");

        reset();

    } catch (err) {

        toast.error(
            err?.response?.data?.message ||
            "Something went wrong."
        );

    }

};

    return (

        <form

            onSubmit={handleSubmit(onSubmit)}

            className="space-y-6"

        >

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">


               

                {/* Form */}

                <div className="p-8">

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                        {/* Employee */}

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">

                                Employee
                                <span className="ml-1 text-red-500">*</span>

                            </label>

                            <select
                                {...register("employee")}
                                className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-4
                        text-sm
                        text-slate-700
                        outline-none
                        transition-all
                        focus:border-[#0D3B8E]
                        focus:ring-4
                        focus:ring-blue-100
                    "
                            >

                                <option value="">

                                    Select Employee

                                </option>

                                {employees.map((item) => (

                                    <option
                                        key={item._id}
                                        value={item._id}
                                    >

                                        {item.name} ({item.employeeCode})

                                    </option>

                                ))}

                            </select>

                        </div>

                        {/* Salary Structure */}

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">

                                Salary Structure
                                <span className="ml-1 text-red-500">*</span>

                            </label>

                            <select
                                {...register("salaryStructure")}
                                className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-4
                        text-sm
                        text-slate-700
                        outline-none
                        transition-all
                        focus:border-[#0D3B8E]
                        focus:ring-4
                        focus:ring-blue-100
                    "
                            >

                                <option value="">

                                    Select Salary Structure

                                </option>

                                {structures.map((item) => (

                                    <option
                                        key={item._id}
                                        value={item._id}
                                    >

                                        {item.structureName}

                                    </option>

                                ))}

                            </select>

                        </div>

                        {/* Effective Date */}

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">

                                Effective From

                            </label>

                            <input
                                type="date"
                                {...register("effectiveFrom")}
                                className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-300
                        px-4
                        text-sm
                        outline-none
                        transition-all
                        focus:border-[#0D3B8E]
                        focus:ring-4
                        focus:ring-blue-100
                    "
                            />

                        </div>

                        {/* Remarks */}

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">

                                Remarks

                            </label>

                            <input
                                {...register("remarks")}
                                placeholder="Enter remarks (optional)"
                                className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-300
                        px-4
                        text-sm
                        outline-none
                        transition-all
                        focus:border-[#0D3B8E]
                        focus:ring-4
                        focus:ring-blue-100
                    "
                            />

                        </div>

                    </div>

                </div>

            </div>

            {structure && (

                <div className="rounded-3xl border bg-white shadow-sm overflow-hidden">

                    <div className="px-8 py-5 border-b">

                        <h3 className="text-lg font-semibold">

                            Salary Preview

                        </h3>

                    </div>

                    <div className="p-8">

                        <table className="w-full">

                            <thead>

                                <tr className="border-b">

                                    <th className="text-left py-3">

                                        Salary Head

                                    </th>

                                    <th className="text-right py-3">

                                        Amount

                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {Array.isArray(structure?.salaryHeads) &&
                                    structure.salaryHeads.map((head) => (

                                        <tr

                                            key={head.head?._id || head._id}

                                            className="border-b"

                                        >

                                            <td className="py-3">

                                                {head.head?.headName || "-"}

                                            </td>

                                            <td className="text-right">

                                                ₹ {head.amount ?? 0}

                                            </td>

                                        </tr>

                                    ))}

                            </tbody>

                        </table>

                        <div className="grid lg:grid-cols-3 gap-6 mt-8">

                            <div className="rounded-xl border p-5">

                                <p className="text-sm text-slate-500">

                                    Gross Salary

                                </p>

                                <h2 className="text-2xl font-bold mt-2">

                                    ₹ {structure.grossSalary}

                                </h2>

                            </div>

                            <div className="rounded-xl border p-5">

                                <p className="text-sm text-slate-500">

                                    Monthly CTC

                                </p>

                                <h2 className="text-2xl font-bold mt-2">

                                    ₹ {structure.monthlyCTC}

                                </h2>

                            </div>

                            <div className="rounded-xl border p-5">

                                <p className="text-sm text-slate-500">

                                    Annual CTC

                                </p>

                                <h2 className="text-2xl font-bold mt-2">

                                    ₹ {structure.annualCTC}

                                </h2>

                            </div>

                        </div>

                    </div>

                </div>

            )}

            <div className="flex justify-end">

                <button

                    disabled={loading}

                    className="h-12 px-8 rounded-xl bg-blue-700 text-white hover:bg-blue-800"

                >

                    {loading

                        ? "Assigning..."

                        : "Assign Salary"}

                </button>

            </div>

        </form>

    );

}