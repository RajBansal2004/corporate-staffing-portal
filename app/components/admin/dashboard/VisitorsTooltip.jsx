"use client";

export default function VisitorsTooltip({
    active,
    payload,
    label,
}) {

    if (
        !active ||
        !payload?.length
    ) {
        return null;
    }


    return (

        <div
            className="
                rounded-xl
                border
                border-[#EDF2F8]
                bg-white
                px-3
                py-2
                shadow-lg
            "
        >

            <p
                className="
                    text-[11px]
                    font-medium
                    text-slate-400
                "
            >
                {label}
            </p>


            <div
                className="
                    mt-1
                    flex
                    items-center
                    gap-1.5
                "
            >

                <span
                    className="
                        h-2
                        w-2
                        rounded-full
                        bg-[#2563EB]
                    "
                />


                <span
                    className="
                        text-xs
                        font-semibold
                        text-[#082F74]
                    "
                >
                    Visitors:{" "}
                    {Number(
                        payload[0]?.value || 0
                    ).toLocaleString()}
                </span>

            </div>

        </div>

    );

}