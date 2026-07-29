"use client";

import { useEffect, useState } from "react";

import { Clock3 } from "lucide-react";

export default function CountdownBadge({ interviewDate }) {

    const [label, setLabel] = useState("");

    useEffect(() => {

        function update() {

            const now = new Date();

            const target = new Date(interviewDate);

            const diff = target - now;

            if (diff <= 0) {

                setLabel("Interview Started");

                return;

            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));

            const hours = Math.floor(

                (diff % (1000 * 60 * 60 * 24)) /

                (1000 * 60 * 60)

            );

            const minutes = Math.floor(

                (diff % (1000 * 60 * 60)) /

                (1000 * 60)

            );

            if (days > 0) {

                setLabel(`Starts in ${days} Day${days > 1 ? "s" : ""}`);

            }

            else if (hours > 0) {

                setLabel(`Starts in ${hours} Hour${hours > 1 ? "s" : ""}`);

            }

            else {

                setLabel(`Starts in ${minutes} Min`);

            }

        }

        update();

        const timer = setInterval(update, 60000);

        return () => clearInterval(timer);

    }, [interviewDate]);

    return (

        <div
            className="
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-amber-100
            px-4
            py-2
            text-sm
            font-semibold
            text-amber-700
        "
        >

            <Clock3 size={16} />

            {label}

        </div>

    );

}