
"use client";

import {

Calendar,

Clock,

Building2

} from "lucide-react";

export default function CandidateInterviewCard({

interview

}){

return(

<div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

<h2 className="text-xl font-bold">

Upcoming Interview

</h2>

{

interview

?

<div className="mt-6 space-y-4">

<div className="flex items-center gap-3">

<Building2 className="text-[#0D3B8E]"/>

<span>

{interview.company}

</span>

</div>

<div className="flex items-center gap-3">

<Calendar className="text-[#0D3B8E]"/>

<span>

{interview.date}

</span>

</div>

<div className="flex items-center gap-3">

<Clock className="text-[#0D3B8E]"/>

<span>

{interview.time}

</span>

</div>

</div>

:

<div className="mt-6 rounded-xl bg-slate-50 p-5 text-center">

<p className="text-slate-500">

No Interview Scheduled

</p>

</div>

}

</div>

);

}