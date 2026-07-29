"use client";

import Link from "next/link";

import {

Upload,

User,

Briefcase,

FileText,

ArrowRight

} from "lucide-react";

const actions=[

{

title:"Upload Resume",

description:"Keep resume updated",

href:"/candidate/profile",

icon:Upload,

color:"bg-blue-50 text-[#0D3B8E]"

},

{

title:"Update Profile",

description:"Complete profile",

href:"/candidate/profile",

icon:User,

color:"bg-green-50 text-green-700"

},

{

title:"Browse Jobs",

description:"Find new openings",

href:"/jobs",

icon:Briefcase,

color:"bg-orange-50 text-orange-600"

},

{

title:"Applications",

description:"Track status",

href:"/candidate/applications",

icon:FileText,

color:"bg-purple-50 text-purple-700"

}

];

export default function CandidateQuickActions(){

return(

<div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

<h2 className="text-xl font-bold">

Quick Actions

</h2>

<div className="grid md:grid-cols-2 gap-5 mt-6">

{

actions.map((item,index)=>(

<Link

key={index}

href={item.href}

className="
group
rounded-2xl
border
border-slate-200
p-5
transition-all
duration-300
hover:border-[#0D3B8E]
hover:shadow-md
"

>

<div className="flex items-start justify-between">

<div>

<div

className={`
h-14
w-14
rounded-xl
flex
items-center
justify-center
${item.color}
`}

>

<item.icon size={26}/>

</div>

<h3 className="mt-5 font-semibold">

{item.title}

</h3>

<p className="mt-2 text-sm text-slate-500">

{item.description}

</p>

</div>

<ArrowRight

size={20}

className="
text-slate-400
group-hover:translate-x-1
transition
"

/>

</div>

</Link>

))

}

</div>

</div>

);

}