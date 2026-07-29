"use client";

import {

    Trophy,

    XCircle,

    Clock3,

    CheckCircle2

} from "lucide-react";

export default function InterviewResultCard({

    interview

}){

    if(interview.status==="Selected"){

        return(

            <ResultBox

                color="green"

                icon={Trophy}

                title="Congratulations!"

                description="You have successfully cleared this interview round. HR will contact you shortly for the next process."

            />

        );

    }

    if(interview.status==="Rejected"){

        return(

            <ResultBox

                color="red"

                icon={XCircle}

                title="Interview Closed"

                description={

                    interview.remarks ||

                    "Unfortunately you were not selected for this opportunity."

                }

            />

        );

    }

    if(interview.status==="Completed"){

        return(

            <ResultBox

                color="blue"

                icon={CheckCircle2}

                title="Interview Completed"

                description="Your interview has been completed successfully. HR will review your performance and update your application soon."

            />

        );

    }

    return(

        <ResultBox

            color="amber"

            icon={Clock3}

            title="Interview Scheduled"

            description="Please join the meeting before the scheduled time and keep all required documents ready."

        />

    );

}

function ResultBox({

    color,

    icon:Icon,

    title,

    description

}){

    const styles={

        green:"bg-green-50 border-green-200 text-green-700",

        red:"bg-red-50 border-red-200 text-red-700",

        blue:"bg-blue-50 border-blue-200 text-blue-700",

        amber:"bg-amber-50 border-amber-200 text-amber-700"

    };

    return(

        <div
            className={`
                rounded-3xl
                border
                p-8
                ${styles[color]}
            `}
        >

            <Icon size={42}/>

            <h2 className="mt-5 text-3xl font-bold">

                {title}

            </h2>

            <p className="mt-4 leading-8">

                {description}

            </p>

        </div>

    );

}