"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
    CalendarDays,
    FileText,
    Send,
    UploadCloud,
} from "lucide-react";

import LeaveService from "../../../services/leave.service";

const leaveTypes = [

    "Casual Leave",

    "Sick Leave",

    "Earned Leave",

    "Emergency Leave",

    "Comp Off",

    "Leave Without Pay",

    "Maternity Leave",

    "Paternity Leave",

];

export default function ApplyLeaveForm({

    employee,

}) {

    const router = useRouter();

    const [loading,setLoading]=useState(false);

    const [attachment,setAttachment]=useState(null);

    const [form,setForm]=useState({
        leaveType:"",

        fromDate:"",

        toDate:"",

        totalDays:1,

        reason:"",

    });

    function calculateDays(from,to){

        if(!from || !to) return 1;

        const start=new Date(from);

        const end=new Date(to);

        const diff=end-start;

        return Math.floor(diff/(1000*60*60*24))+1;

    }

    function handleChange(e){

        const {name,value}=e.target;

        const updated={

            ...form,

            [name]:value,

        };

        updated.totalDays=calculateDays(

            updated.fromDate,

            updated.toDate

        );

        setForm(updated);

    }

    async function handleSubmit(e){

        e.preventDefault();

        try{

            setLoading(true);

            const res=await LeaveService.applyLeave(form);

            if(attachment){

                await LeaveService.uploadAttachment(

                    res.data.data._id,

                    attachment

                );

            }

            router.push("/employee/leaves");

        }

        finally{

            setLoading(false);

        }

    }

    return(

        <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
        >

            {/* Header */}

            <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-8 text-white">

                <h1 className="text-3xl font-bold">

                    Apply Leave

                </h1>

                <p className="mt-2 text-blue-100">

                    Submit your leave request for approval.

                </p>

            </div>

            <div className="grid gap-8 p-8 lg:grid-cols-2">

                {/* Leave Type */}

                <div>

                    <label className="mb-2 block font-semibold">

                        Leave Type

                    </label>

                    <select

                        name="leaveType"

                        value={form.leaveType}

                        onChange={handleChange}

                        className="w-full rounded-xl border border-slate-300 p-4"

                        required

                    >

                        <option value="">

                            Select Leave Type

                        </option>

                        {

                            leaveTypes.map(type=>(

                                <option

                                    key={type}

                                    value={type}

                                >

                                    {type}

                                </option>

                            ))

                        }

                    </select>

                </div>

                {/* Total Days */}

                <div>

                    <label className="mb-2 block font-semibold">

                        Total Days

                    </label>

                    <input

                        readOnly

                        value={form.totalDays}

                        className="w-full rounded-xl border border-slate-300 bg-slate-50 p-4"

                    />

                </div>

                {/* From */}

                <div>

                    <label className="mb-2 block font-semibold">

                        From Date

                    </label>

                    <input

                        type="date"

                        name="fromDate"

                        value={form.fromDate}

                        onChange={handleChange}

                        className="w-full rounded-xl border border-slate-300 p-4"

                        required

                    />

                </div>

                {/* To */}

                <div>

                    <label className="mb-2 block font-semibold">

                        To Date

                    </label>

                    <input

                        type="date"

                        name="toDate"

                        value={form.toDate}

                        onChange={handleChange}

                        className="w-full rounded-xl border border-slate-300 p-4"

                        required

                    />

                </div>

            </div>

            {/* Reason */}

            <div className="px-8">

                <label className="mb-2 flex items-center gap-2 font-semibold">

                    <FileText size={18}/>

                    Reason

                </label>

                <textarea

                    rows={5}

                    name="reason"

                    value={form.reason}

                    onChange={handleChange}

                    className="w-full rounded-2xl border border-slate-300 p-5"

                    placeholder="Write your reason..."

                    required

                />

            </div>

            {/* Attachment */}

            <div className="p-8">

                <label className="mb-3 flex items-center gap-2 font-semibold">

                    <UploadCloud size={18}/>

                    Attachment

                </label>

                <input

                    type="file"

                    onChange={(e)=>setAttachment(e.target.files[0])}

                    className="w-full rounded-xl border border-dashed border-slate-300 p-6"

                />

            </div>

            {/* Footer */}

            <div className="flex justify-end border-t bg-slate-50 p-8">

                <button

                    disabled={loading}

                    className="inline-flex items-center gap-3 rounded-2xl bg-blue-700 px-8 py-4 font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50"

                >

                    <Send size={18}/>

                    {

                        loading

                        ? "Submitting..."

                        : "Apply Leave"

                    }

                </button>

            </div>

        </form>

    );

}