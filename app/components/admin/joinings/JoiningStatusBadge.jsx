"use client";

export default function JoiningStatusBadge({

    status,

}) {

    const styles = {

        Pending:
            "bg-yellow-100 text-yellow-700",

        "Documents Pending":
            "bg-orange-100 text-orange-700",

        "KYC Pending":
            "bg-purple-100 text-purple-700",

        Approved:
            "bg-blue-100 text-blue-700",

        Joined:
            "bg-green-100 text-green-700",

        Cancelled:
            "bg-red-100 text-red-700",

    };

    return (

        <span

            className={`
                inline-flex
                items-center
                rounded-full
                px-3
                py-1
                text-xs
                font-semibold
                ${styles[status] || "bg-slate-100 text-slate-700"}
            `}

        >

            {status || "Unknown"}

        </span>

    );

}