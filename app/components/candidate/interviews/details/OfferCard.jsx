"use client";

import {
    BadgeIndianRupee,
    CalendarDays,
    Download,
    Building2,
    BriefcaseBusiness,
} from "lucide-react";

export default function OfferCard({ interview }) {

    const application = interview.application;

    // Offer tabhi show hoga jab application Offered ya Joined ho
    if (
        !application ||
        (
            application.status !== "Offered" &&
            application.status !== "Joined"
        )
    ) {
        return null;
    }

    return (

        <div
            className="
                overflow-hidden
                rounded-3xl
                border
                border-emerald-200
                bg-gradient-to-r
                from-emerald-50
                via-white
                to-emerald-50
                shadow-lg
            "
        >

            <div className="bg-emerald-600 px-8 py-6 text-white">

                <h2 className="text-2xl font-bold">
                    🎉 Offer Released
                </h2>

                <p className="mt-2 text-emerald-100">
                    Congratulations! Your offer has been released successfully.
                </p>

            </div>

            <div className="grid gap-6 p-8 md:grid-cols-2">

                <Info
                    icon={Building2}
                    title="Company"
                    value={
                        interview.client?.companyName ||
                        "G-Coding Infotech"
                    }
                />

                <Info
                    icon={BriefcaseBusiness}
                    title="Position"
                    value={
                        interview.job?.jobTitle ||
                        interview.job?.title ||
                        "Not Available"
                    }
                />

                <Info
                    icon={BadgeIndianRupee}
                    title="Offered Salary"
                    value={
                        application.offeredSalary
                            ? `₹${application.offeredSalary.toLocaleString("en-IN")}`
                            : "As Per Discussion"
                    }
                />

                <Info
                    icon={CalendarDays}
                    title="Joining Date"
                    value={
                        application.joiningDate
                            ? new Date(application.joiningDate).toLocaleDateString(
                                  "en-IN",
                                  {
                                      day: "2-digit",
                                      month: "long",
                                      year: "numeric",
                                  }
                              )
                            : "Will Be Shared Soon"
                    }
                />

            </div>

            {interview.offerLetter && (

                <div className="border-t bg-white px-8 py-6">

                    <button
                        onClick={() =>
                            window.open(
                                interview.offerLetter,
                                "_blank"
                            )
                        }
                        className="
                            inline-flex
                            items-center
                            gap-2
                            rounded-xl
                            bg-emerald-600
                            px-6
                            py-3
                            font-semibold
                            text-white
                            transition
                            hover:bg-emerald-700
                        "
                    >

                        <Download size={18} />

                        Download Offer Letter

                    </button>

                </div>

            )}

        </div>

    );
}

function Info({
    icon: Icon,
    title,
    value,
}) {

    return (

        <div className="rounded-2xl border bg-white p-5 shadow-sm">

            <div className="flex items-center gap-2">

                <Icon
                    size={18}
                    className="text-emerald-600"
                />

                <span className="text-sm font-medium text-slate-500">
                    {title}
                </span>

            </div>

            <h3 className="mt-3 text-lg font-bold text-slate-800">
                {value}
            </h3>

        </div>

    );

}