"use client";

import {

    Video,

    MapPin

} from "lucide-react";

export default function MeetingButton({

    interview

}) {

    if (interview.interviewMode === "Online") {

        return (

            <button

                onClick={() =>

                    window.open(

                        interview.meetingLink,

                        "_blank"

                    )

                }

                className="
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-blue-600
                px-5
                py-3
                font-semibold
                text-white
                transition
                hover:bg-blue-700
            "

            >

                <Video size={18}/>

                Join Meeting

            </button>

        );

    }

    return (

        <button

            onClick={() =>

                window.open(

                    `https://maps.google.com/?q=${encodeURIComponent(

                        interview.location

                    )}`,

                    "_blank"

                )

            }

            className="
            inline-flex
            items-center
            gap-2
            rounded-xl
            bg-emerald-600
            px-5
            py-3
            font-semibold
            text-white
            transition
            hover:bg-emerald-700
        "

        >

            <MapPin size={18}/>

            View Location

        </button>

    );

}