"use client";

export default function RecentApplications({

    applications = [],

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

                        Recent Applications

                    </h2>

                </div>

            </div>

            {/* Body */}

            <div className="divide-y divide-[#EEF2F7]">

                {

                    applications.length > 0 ?

                        applications.map((item) => {

                            const name =
                                item.candidate?.user?.name ||
                                item.candidate?.name ||
                                "Unknown";

                            return (

                                <div
                                    key={item._id}
                                    className="
                                    flex
                                    items-center
                                    justify-between
                                    px-6
                                    py-2
                                    hover:bg-[#F8FAFD]
                                    transition-all
                                    "
                                >

                                    {/* Left */}

                                    <div className="flex items-center gap-4">

                                        <div
                                            className="
                                            w-10
                                            h-10
                                            rounded-full
                                            bg-blue-500
                                            text-white
                                            flex
                                            items-center
                                            justify-center
                                            font-semibold
                                            text-sm
                                            "
                                        >

                                            {

                                                name
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")
                                                    .substring(0, 2)
                                                    .toUpperCase()

                                            }

                                        </div>

                                        <div>

                                            <h3
                                                className="
                                                text-[14px]
                                                font-semibold
                                                text-[#111827]
                                                "
                                            >

                                                {name}

                                            </h3>

                                            <p
                                                className="
                                                text-[13px]
                                                text-gray-500
                                                "
                                            >

                                                {item.job?.title || "-"}

                                            </p>

                                        </div>

                                    </div>

                                    {/* Right */}

                                    <div className="text-right">

                                        <p
                                            className="
                                            text-xs
                                            text-gray-400
                                            "
                                        >

                                            {

                                                item.createdAt
                                                    ? new Date(
                                                        item.createdAt
                                                    ).toLocaleDateString()
                                                    : "-"

                                            }

                                        </p>

                                    </div>

                                </div>

                            );

                        })

                        :

                        (

                            <div className="py-10 text-center text-sm text-gray-500">

                                No Recent Applications

                            </div>

                        )

                }

            </div>

        </div>

    );

}