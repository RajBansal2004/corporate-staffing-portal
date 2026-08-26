"use client";

import Link from "next/link";

import {

Calendar,

ArrowRight,

MapPin,

Building2,

CircleDot,

} from "lucide-react";

const statusColor={

Applied:"bg-blue-100 text-blue-700",

Screening:"bg-yellow-100 text-yellow-700",

Interview:"bg-purple-100 text-purple-700",

Selected:"bg-green-100 text-green-700",

Rejected:"bg-red-100 text-red-700",

};

export default function CandidateApplications({

applications=[]

}){

return(

<div className="rounded-2xl border border-slate-200/80 bg-white shadow-xs">

<div className="flex items-center justify-between p-6 border-b border-slate-100">

<h2 className="text-xl font-bold">

Recent Applications

</h2>

<Link

href="/candidate/applications"

className="text-[#0D3B8E] text-sm font-semibold"

>

View All

</Link>

</div>

<div>

{

applications.length===0

?

<div className="py-16 text-center">

<p className="text-slate-500">

No Applications Found

</p>

</div>

:

applications.slice(0,5).map((item,index)=>(

<div

key={item._id}

className="
group
border-b
border-slate-100
last:border-none
p-6
transition
hover:bg-slate-50
"

>

<div className="flex justify-between">

<div className="flex gap-4">

<div className="mt-1">

<CircleDot

size={20}

className="text-[#0D3B8E]"

/>

</div>

<div>

<h3 className="font-semibold text-lg">

{item.job?.title}

</h3>

<div className="flex gap-5 mt-2 text-sm text-slate-500">

<div className="flex gap-2">

<Building2 size={15}/>

{item.company ||

"Company"

}

</div>

<div className="flex gap-2">

<MapPin size={15}/>

{item.job?.location}

</div>

</div>

<div className="mt-3 flex gap-3 items-center">

<span

className={`
px-3
py-1
rounded-full
text-xs
font-semibold
${statusColor[item.status]}
`}

>

{item.status}

</span>

<span className="text-xs text-slate-400">

<Calendar

size={13}

className="inline mr-1"

/>

{

new Date(

item.createdAt

).toLocaleDateString()

}

</span>

</div>

</div>

</div>

<Link

href={`/candidate/applications/${item._id}`}

className="
opacity-0
group-hover:opacity-100
transition
"

>

<ArrowRight/>

</Link>

</div>

</div>

))

}

</div>

</div>

);

}