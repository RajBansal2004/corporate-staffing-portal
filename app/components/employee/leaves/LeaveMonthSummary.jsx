"use client";

import {

CheckCircle2,

Clock3,

XCircle,

Ban,

} from "lucide-react";

export default function LeaveMonthSummary(){

return(

<div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

<Card

title="Approved"

value={8}

icon={<CheckCircle2/>}

color="green"

/>

<Card

title="Pending"

value={2}

icon={<Clock3/>}

color="amber"

/>

<Card

title="Rejected"

value={1}

icon={<XCircle/>}

color="red"

/>

<Card

title="Cancelled"

value={0}

icon={<Ban/>}

color="slate"

/>

</div>

)

}

function Card({

title,

value,

icon,

color,

}){

const bg={

green:"bg-green-100",

amber:"bg-amber-100",

red:"bg-red-100",

slate:"bg-slate-100",

};

return(

<div className="rounded-3xl border bg-white p-6 shadow-sm">

<div className="flex justify-between">

<div>

<p className="text-slate-500">

{title}

</p>

<h2 className="mt-2 text-4xl font-bold">

{value}

</h2>

</div>

<div className={`${bg[color]} rounded-2xl p-4`}>

{icon}

</div>

</div>

</div>

)

}