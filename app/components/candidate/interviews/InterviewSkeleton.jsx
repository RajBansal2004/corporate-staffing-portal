"use client";

export default function InterviewSkeleton(){

    return(

        <div className="space-y-6">

            {

                [...Array(4)].map((_,i)=>(

                    <div

                        key={i}

                        className="
                        h-48
                        animate-pulse
                        rounded-3xl
                        bg-slate-100
                    "

                    />

                ))

            }

        </div>

    );

}