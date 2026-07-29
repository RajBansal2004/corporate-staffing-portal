"use client";

export default function VisitorsTooltip({

active,

payload,

}){

if(!active || !payload?.length) return null;

return(

<div
className="
bg-white
rounded-xl
shadow-xl
border
border-[#EDF2F8]
px-4
py-3
"
>

<p className="text-xs text-gray-500">

Visitors

</p>

<h4 className="font-bold text-[#173168]">

{payload[0].value}

</h4>

</div>

);

}