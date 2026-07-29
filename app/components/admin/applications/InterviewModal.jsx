"use client";

import { useEffect, useState } from "react";
import { X, CalendarDays, MapPin, Video } from "lucide-react";

const initialState = {

    interviewDate: "",

    interviewMode: "Online",

    interviewLocation: "",

};

export default function InterviewModal({

    open,

    onClose,

    onSubmit,

    loading = false,

    application,

}) {

    const [form, setForm] = useState(initialState);

    useEffect(() => {

        if (!application) {

            setForm(initialState);

            return;

        }

        setForm({

            interviewDate:

                application.interviewDate

                    ? new Date(application.interviewDate)

                          .toISOString()

                          .slice(0, 16)

                    : "",

            interviewMode:

                application.interviewMode ||

                "Online",

            interviewLocation:

                application.interviewLocation ||

                "",

        });

    }, [application]);

    if (!open) return null;

    function handleChange(e) {

        const {

            name,

            value,

        } = e.target;

        setForm(prev => ({

            ...prev,

            [name]: value,

        }));

    }

    function handleSubmit(e) {

        e.preventDefault();

        onSubmit(form);

    }

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl">

                {/* Header */}

                <div className="flex items-center justify-between border-b px-6 py-5">

                    <div>

                        <h2 className="text-xl font-bold text-slate-800">

                            Schedule Interview

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            Schedule candidate interview.

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                        className="rounded-lg p-2 hover:bg-slate-100"

                    >

                        <X size={20} />

                    </button>

                </div>

                {/* Body */}

                <form

                    onSubmit={handleSubmit}

                    className="space-y-6 p-6"

                >

                    {/* Interview Date */}

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                            <CalendarDays size={16} />

                            Interview Date

                        </label>

                        <input

                            type="datetime-local"

                            name="interviewDate"

                            value={form.interviewDate}

                            onChange={handleChange}

                            required

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Interview Mode */}

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                            <Video size={16} />

                            Interview Mode

                        </label>

                        <select

                            name="interviewMode"

                            value={form.interviewMode}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        >

                            <option value="Online">

                                Online

                            </option>

                            <option value="Offline">

                                Offline

                            </option>

                        </select>

                    </div>

                    {/* Location */}

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                            <MapPin size={16} />

                            {

                                form.interviewMode === "Online"

                                    ?

                                    "Meeting Link"

                                    :

                                    "Interview Location"

                            }

                        </label>

                        <textarea

                            rows={3}

                            name="interviewLocation"

                            value={form.interviewLocation}

                            onChange={handleChange}

                            placeholder={

                                form.interviewMode === "Online"

                                    ?

                                    "Paste Google Meet / Zoom / Teams Link"

                                    :

                                    "Office Address"

                            }

                            required

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Footer */}

                    <div className="flex justify-end gap-3 border-t pt-5">

                        <button

                            type="button"

                            onClick={onClose}

                            className="rounded-xl border border-slate-300 px-5 py-3 font-medium hover:bg-slate-100"

                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            disabled={loading}

                            className="rounded-xl bg-[#0D3B8E] px-6 py-3 font-semibold text-white hover:bg-[#1149ab] disabled:opacity-50"

                        >

                            {

                                loading

                                    ?

                                    "Scheduling..."

                                    :

                                    "Schedule Interview"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}