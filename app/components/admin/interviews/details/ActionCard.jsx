"use client";

import {
    CalendarClock,
    CheckCircle2,
    ArrowRightCircle,
    UserCheck,
    XCircle,
    FileText,
} from "lucide-react";

export default function ActionCard({

    interview,

    onReschedule,

    onComplete,

    onNextRound,

    onSelect,

    onReject,

    onReport,

}) {

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-200 px-6 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Quick Actions

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Perform interview actions.

                </p>

            </div>

            {/* Body */}

            <div className="space-y-4 p-6">

                <ActionButton

                    icon={<CalendarClock size={20}/>}

                    title="Reschedule Interview"

                    color="blue"

                    onClick={() => onReschedule?.(interview)}

                />

                <ActionButton

                    icon={<CheckCircle2 size={20}/>}

                    title="Complete Interview"

                    color="green"

                    onClick={() => onComplete?.(interview)}

                />

                <ActionButton

                    icon={<ArrowRightCircle size={20}/>}

                    title="Schedule Next Round"

                    color="orange"

                    onClick={() => onNextRound?.(interview)}

                />

                <ActionButton

                    icon={<UserCheck size={20}/>}

                    title="Select Candidate"

                    color="emerald"

                    onClick={() => onSelect?.(interview)}

                />

                <ActionButton

                    icon={<XCircle size={20}/>}

                    title="Reject Candidate"

                    color="red"

                    onClick={() => onReject?.(interview)}

                />

                <ActionButton

                    icon={<FileText size={20}/>}

                    title="Generate Report"

                    color="slate"

                    onClick={() => onReport?.(interview)}

                />

            </div>

        </div>

    );

}

function ActionButton({

    icon,

    title,

    color,

    onClick,

}) {

    const styles = {

        blue: "bg-blue-50 text-blue-700 hover:bg-blue-100",

        green: "bg-green-50 text-green-700 hover:bg-green-100",

        orange: "bg-orange-50 text-orange-700 hover:bg-orange-100",

        emerald: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100",

        red: "bg-red-50 text-red-700 hover:bg-red-100",

        slate: "bg-slate-100 text-slate-700 hover:bg-slate-200",

    };

    return (

        <button

            onClick={onClick}

            className={`
                w-full
                flex
                items-center
                gap-4
                rounded-2xl
                px-5
                py-4
                transition
                ${styles[color]}
            `}

        >

            {icon}

            <span className="font-semibold">

                {title}

            </span>

        </button>

    );

}