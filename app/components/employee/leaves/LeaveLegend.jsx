"use client";

const items=[

{

title:"Approved",

color:"bg-green-500"

},

{

title:"Pending",

color:"bg-amber-500"

},

{

title:"Rejected",

color:"bg-red-500"

},

{

title:"Cancelled",

color:"bg-slate-500"

},

];

export default function LeaveLegend(){

return(

<div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

<h2 className="text-xl font-bold">

Calendar Legend

</h2>

<div className="mt-6 flex flex-wrap gap-5">

{

items.map(item=>(

<div

key={item.title}

className="flex items-center gap-3"

>

<div

className={`h-4 w-4 rounded-full ${item.color}`}

/>

<span>

{item.title}

</span>

</div>

))

}

</div>

</div>

)

}