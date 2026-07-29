"use client";

export default function RecentLeads({

    leads = [],

}) {

    return (

        <div
            className="
            bg-white
            rounded-2xl
            shadow-md
            overflow-hidden
            "
        >

            {/* Header */}

            <div
                className="
                flex
                items-center
                justify-between
                px-6
                py-5
                "
            >

                <div>

                    <h2 className="text-[18px] font-semibold text-[#0D3B8E]">

                        Recent Leads

                    </h2>

                </div>

            </div>

            {/* Body */}

            <div className="divide-y divide-[#EEF2F7]">

                {

                    leads.length > 0 ?

                        leads.map((lead) => {

                            const person =
                                lead.contactPerson ||
                                "Unknown";

                            return (

                                <div
                                    key={lead._id}
                                    className="
                                    px-6
                                    py-2
                                    flex
                                    items-center
                                    justify-between
                                    hover:bg-[#F8FAFD]
                                    transition
                                    "
                                >

                                    <div className="flex items-center gap-4">

                                        {/* Avatar */}

                                        <div
                                            className="
                                            w-10
                                            h-10
                                            rounded-full
                                            bg-blue-700
                                            flex
                                            items-center
                                            justify-center
                                            text-white
                                            font-semibold
                                            text-sm
                                            "
                                        >

                                            {

                                                person
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")
                                                    .substring(0, 2)
                                                    .toUpperCase()

                                            }

                                        </div>

                                        {/* Info */}

                                        <div>

                                            <h3
                                                className="
                                                text-[14px]
                                                font-semibold
                                                text-[#111827]
                                                "
                                            >

                                                {

                                                    lead.company ||

                                                    lead.companyName ||

                                                    "-"

                                                }

                                            </h3>

                                            <p
                                                className="
                                                text-[13px]
                                                text-gray-500
                                                "
                                            >

                                                {person}

                                                {

                                                    lead.service &&
                                                    ` • ${lead.service}`

                                                }

                                            </p>

                                        </div>

                                    </div>

                                    {/* Right */}

                                    <div className="text-right">

                                        <p className="text-xs text-gray-400">

                                            {

                                                lead.createdAt

                                                    ?

                                                    new Date(

                                                        lead.createdAt

                                                    ).toLocaleDateString()

                                                    :

                                                    "-"

                                            }

                                        </p>

                                    </div>

                                </div>

                            );

                        })

                        :

                        (

                            <div className="py-10 text-center text-sm text-gray-500">

                                No Recent Leads

                            </div>

                        )

                }

            </div>

        </div>

    );

}