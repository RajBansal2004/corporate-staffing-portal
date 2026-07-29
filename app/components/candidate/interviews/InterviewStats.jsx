"use client";

export default function InterviewStats({

    icon: Icon,

    title,

    value

}){

    return(

        <div
            className="
            rounded-2xl
            border
            border-white/20
            bg-white/10
            backdrop-blur-md
            p-5
        "
        >

            <div className="flex items-center justify-between">

                <p className="text-blue-100">

                    {title}

                </p>

                <Icon size={22}/>

            </div>

            <h2 className="mt-3 text-4xl font-bold">

                {value}

            </h2>

        </div>

    );

}