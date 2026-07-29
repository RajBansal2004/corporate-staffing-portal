"use client";

import Image from "next/image";

import Link from "next/link";

import {

Mail,

Phone,

MapPin,

GraduationCap,

Briefcase,

FileText,

Edit,

BadgeCheck

} from "lucide-react";

export default function CandidateProfileCard({

profile

}){

const percent=calculateProfile(profile);

return(

<div
className="
rounded-3xl
bg-white
border
border-slate-200
overflow-hidden
shadow-sm
"
>

{/* Header */}

<div
className="
bg-gradient-to-r
from-[#0D3B8E]
to-[#2563EB]
h-28
"
/>

<div className="px-6 pb-6">

<div className="-mt-14 flex justify-between items-end">

<div className="relative">

<Image

src={
profile?.profileImage?.url ||
"/avatar.png"
}

alt="profile"

width={110}

height={110}

className="
rounded-full
border-4
border-white
object-cover
shadow-lg
"
/>

<div
className="
absolute
bottom-1
right-1
h-7
w-7
rounded-full
bg-green-500
border-4
border-white
"
/>

</div>

<Link

href="/candidate/profile"

className="
h-10
px-5
rounded-xl
border
border-slate-200
text-sm
font-semibold
hover:bg-slate-50
flex
items-center
gap-2
"

>

<Edit size={16}/>

Edit

</Link>

</div>

<h2 className="mt-5 text-2xl font-bold">

{profile.user?.name}

</h2>

<p className="text-slate-500">

Candidate

</p>

{/* Progress */}

<div className="mt-6">

<div className="flex justify-between">

<p className="text-sm">

Profile Completion

</p>

<p className="font-semibold">

{percent}%

</p>

</div>

<div className="mt-2 h-2 rounded-full bg-slate-100">

<div

style={{

width:`${percent}%`

}}

className="
h-2
rounded-full
bg-[#0D3B8E]
transition-all
duration-700
"

/>

</div>

</div>

{/* Info */}

<div className="mt-8 space-y-4">

<Info

icon={Mail}

title="Email"

value={profile.user?.email}

/>

<Info

icon={Phone}

title="Mobile"

value={profile.user?.mobile}

/>

<Info

icon={MapPin}

title="Location"

value={
profile.currentLocation ||
"N/A"
}

/>

<Info

icon={GraduationCap}

title="Qualification"

value={
profile.qualification
}

/>

<Info

icon={Briefcase}

title="Experience"

value={`${profile.experience} Years`}

/>

<Info

icon={FileText}

title="Resume"

value={
profile.resume?.url
?

"Uploaded"

:

"Not Uploaded"
}

/>

</div>

{/* Status */}

<div
className="
mt-8
rounded-2xl
bg-[#EEF4FF]
p-4
"
>

<div className="flex items-center gap-3">

<BadgeCheck
size={22}
className="text-[#0D3B8E]"
/>

<div>

<p className="font-semibold">

Status

</p>

<p className="text-sm text-slate-500">

{profile.status}

</p>

</div>

</div>

</div>

</div>

</div>

);

}

function Info({

icon:Icon,

title,

value

}){

return(

<div className="flex items-center gap-4">

<div
className="
h-11
w-11
rounded-xl
bg-[#EEF4FF]
flex
items-center
justify-center
"
>

<Icon
size={18}
className="text-[#0D3B8E]"
/>

</div>

<div>

<p className="text-xs text-slate-400">

{title}

</p>

<p className="font-medium">

{value || "N/A"}

</p>

</div>

</div>

);

}

function calculateProfile(profile){

let total=10;

let completed=0;

if(profile.user?.name) completed++;

if(profile.user?.email) completed++;

if(profile.user?.mobile) completed++;

if(profile.qualification) completed++;

if(profile.currentLocation) completed++;

if(profile.skills?.length) completed++;

if(profile.resume?.url) completed++;

if(profile.profileImage?.url) completed++;

return Math.round(

(completed/total)*100

);

}