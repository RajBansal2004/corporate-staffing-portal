"use client";

import {

    MessageSquareQuote

} from "lucide-react";

export default function FeedbackCard({

    interview

}){

    if(interview.status!=="Completed")
        return null;

    return(

        <div
            className="
            rounded-3xl
            border
            bg-white
            p-8
            shadow-sm
        "
        >

            <div className="flex items-center gap-3">

                <MessageSquareQuote

                    className="text-blue-600"

                    size={26}

                />

                <div>

                    <h2 className="text-2xl font-bold">

                        HR Feedback

                    </h2>

                    <p className="text-slate-500">

                        Interviewer's remarks

                    </p>

                </div>

            </div>

            <div
                className="
                mt-6
                rounded-2xl
                bg-slate-50
                p-6
                leading-8
                text-slate-700
            "
            >

                {interview.feedback ||

                    "No feedback available."}

            </div>

            {

                interview.remarks &&

                <div className="mt-6">

                    <h3 className="font-semibold">

                        Additional Remarks

                    </h3>

                    <p className="mt-2 text-slate-600">

                        {interview.remarks}

                    </p>

                </div>

            }

        </div>

    );

}