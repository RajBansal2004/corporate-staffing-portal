"use client";

import { useEffect, useState } from "react";

import InterviewHero from "../../components/candidate/interviews/InterviewHero";
import InterviewSkeleton from "../../components/candidate/interviews/InterviewSkeleton";
import EmptyInterview from "../../components/candidate/interviews/EmptyInterview";
import NextInterviewCard from "../../components/candidate/interviews/NextInterviewCard";
import InterviewCard from "../../components/candidate/interviews/InterviewCard";

import {
    getMyInterviews
} from "../../services/interview.service";

export default function CandidateInterviewPage() {

    const [loading,setLoading]=useState(true);

    const [interviews,setInterviews]=useState([]);

    useEffect(()=>{

        loadInterviews();

    },[]);

    async function loadInterviews(){

        try{

            setLoading(true);

            const res=await getMyInterviews();

            setInterviews(res.data || []);

        }

        finally{

            setLoading(false);

        }

    }

    const upcoming=interviews.find(

        i=>i.status==="Scheduled"

    );

    return(

        <div className="space-y-8">

            <InterviewHero interviews={interviews}/>

            {

                loading ?

                <InterviewSkeleton/>

                :

                interviews.length===0 ?

                <EmptyInterview/>

                :

                <>

                    {

                        upcoming &&

                        <NextInterviewCard

                            interview={upcoming}

                        />

                    }

                    <div className="space-y-6">

                        {

                            interviews.map(item=>(

                                <InterviewCard

                                    key={item._id}

                                    interview={item}

                                />

                            ))

                        }

                    </div>

                </>

            }

        </div>

    );

}