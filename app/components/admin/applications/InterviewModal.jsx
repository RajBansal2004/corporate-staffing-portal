"use client";

import { useEffect, useState } from "react";
import {
    X,
    CalendarDays,
    MapPin,
    Video,
} from "lucide-react";

const initialState = {
    interviewDate: "",
    interviewMode: "Online",
    meetingLink: "",
    location: "",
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

        let interviewDate = "";

        if (application.interviewDate) {
            const date = new Date(application.interviewDate);

            const pad = (value) =>
                String(value).padStart(2, "0");

            interviewDate =
                `${date.getFullYear()}-${pad(
                    date.getMonth() + 1
                )}-${pad(
                    date.getDate()
                )}T${pad(
                    date.getHours()
                )}:${pad(
                    date.getMinutes()
                )}`;
        }

        setForm({
            interviewDate,

            interviewMode:
                application.interviewMode ||
                "Online",

            meetingLink:
                application.meetingLink ||
                "",

            location:
                application.location ||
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

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function handleModeChange(e) {
        const value = e.target.value;

        setForm((prev) => ({
            ...prev,

            interviewMode: value,

            // Don't keep old value when mode changes
            ...(value === "Online"
                ? {
                      location: "",
                  }
                : {
                      meetingLink: "",
                  }),
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        const payload = {
            interviewDate:
                form.interviewDate,

            interviewMode:
                form.interviewMode,

            // IMPORTANT
            meetingLink:
                form.interviewMode === "Online"
                    ? form.meetingLink.trim()
                    : "",

            // IMPORTANT
            location:
                form.interviewMode === "Offline"
                    ? form.location.trim()
                    : "",
        };

        onSubmit(payload);
    }

    return (
        <div
            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                bg-black/50
                p-4
            "
        >
            <div
                className="
                    w-full
                    max-w-xl
                    overflow-hidden
                    rounded-2xl
                    bg-white
                    shadow-2xl
                "
            >
                {/* HEADER */}

                <div
                    className="
                        flex
                        items-center
                        justify-between
                        border-b
                        border-slate-200
                        px-6
                        py-5
                    "
                >
                    <div>
                        <h2
                            className="
                                text-xl
                                font-bold
                                text-slate-800
                            "
                        >
                            Schedule Interview
                        </h2>

                        <p
                            className="
                                mt-1
                                text-sm
                                text-slate-500
                            "
                        >
                            Schedule candidate interview.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="
                            rounded-lg
                            p-2
                            transition
                            hover:bg-slate-100
                        "
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* BODY */}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 p-6"
                >
                    {/* DATE */}

                    <div>
                        <label
                            className="
                                mb-2
                                flex
                                items-center
                                gap-2
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            <CalendarDays size={16} />

                            Interview Date
                        </label>

                        <input
                            type="datetime-local"
                            name="interviewDate"
                            value={form.interviewDate}
                            onChange={handleChange}
                            required
                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-300
                                px-4
                                py-3
                                outline-none
                                transition
                                focus:border-[#0D3B8E]
                                focus:ring-4
                                focus:ring-[#0D3B8E]/10
                            "
                        />
                    </div>

                    {/* MODE */}

                    <div>
                        <label
                            className="
                                mb-2
                                flex
                                items-center
                                gap-2
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            <Video size={16} />

                            Interview Mode
                        </label>

                        <select
                            name="interviewMode"
                            value={form.interviewMode}
                            onChange={handleModeChange}
                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-300
                                px-4
                                py-3
                                outline-none
                                transition
                                focus:border-[#0D3B8E]
                            "
                        >
                            <option value="Online">
                                Online
                            </option>

                            <option value="Offline">
                                Offline
                            </option>
                        </select>
                    </div>

                    {/* ONLINE */}

                    {form.interviewMode === "Online" && (
                        <div>
                            <label
                                className="
                                    mb-2
                                    flex
                                    items-center
                                    gap-2
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                "
                            >
                                <Video size={16} />

                                Meeting Link
                            </label>

                            <textarea
                                rows={3}
                                name="meetingLink"
                                value={form.meetingLink}
                                onChange={handleChange}
                                placeholder="Paste Google Meet / Zoom / Teams link"
                                required
                                className="
                                    w-full
                                    rounded-xl
                                    border
                                    border-slate-300
                                    px-4
                                    py-3
                                    outline-none
                                    transition
                                    focus:border-[#0D3B8E]
                                    focus:ring-4
                                    focus:ring-[#0D3B8E]/10
                                "
                            />

                            <p
                                className="
                                    mt-2
                                    text-xs
                                    text-slate-400
                                "
                            >
                                Example: https://meet.google.com/abc-defg-hij
                            </p>
                        </div>
                    )}

                    {/* OFFLINE */}

                    {form.interviewMode === "Offline" && (
                        <div>
                            <label
                                className="
                                    mb-2
                                    flex
                                    items-center
                                    gap-2
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                "
                            >
                                <MapPin size={16} />

                                Interview Location
                            </label>

                            <textarea
                                rows={3}
                                name="location"
                                value={form.location}
                                onChange={handleChange}
                                placeholder="Enter office address"
                                required
                                className="
                                    w-full
                                    rounded-xl
                                    border
                                    border-slate-300
                                    px-4
                                    py-3
                                    outline-none
                                    transition
                                    focus:border-[#0D3B8E]
                                    focus:ring-4
                                    focus:ring-[#0D3B8E]/10
                                "
                            />
                        </div>
                    )}

                    {/* FOOTER */}

                    <div
                        className="
                            flex
                            justify-end
                            gap-3
                            border-t
                            border-slate-200
                            pt-5
                        "
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                rounded-xl
                                border
                                border-slate-300
                                px-5
                                py-3
                                font-medium
                                text-slate-700
                                transition
                                hover:bg-slate-100
                            "
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="
                                rounded-xl
                                bg-[#0D3B8E]
                                px-6
                                py-3
                                font-semibold
                                text-white
                                transition
                                hover:bg-[#082F74]
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "
                        >
                            {loading
                                ? "Scheduling..."
                                : "Schedule Interview"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}