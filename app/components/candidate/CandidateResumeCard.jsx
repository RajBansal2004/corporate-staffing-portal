"use client";

import {

FileText,

Download,

Upload

} from "lucide-react";

export default function CandidateResumeCard({

profile

}){

const uploaded=!!profile?.resume?.url;

return(

<div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

<div className="flex items-center justify-between">

<h2 className="text-xl font-bold">

Resume

</h2>

<FileText className="text-[#0D3B8E]"/>

</div>

<div className="mt-6">

{

uploaded

?

<>

<div className="rounded-xl bg-green-50 p-5">

<p className="font-semibold text-green-700">

Resume Uploaded

</p>

<p className="text-sm text-slate-500 mt-2">

Your latest resume is available.

</p>

</div>

<a

href={profile.resume.url}

target="_blank"

className="
mt-5
flex
items-center
justify-center
gap-2
rounded-xl
bg-[#0D3B8E]
py-3
text-white
font-medium
"

>

<Download size={18}/>

Download Resume

</a>

</>

:

<>

<div className="rounded-xl bg-red-50 p-5">

<p className="font-semibold text-red-600">

Resume Not Uploaded

</p>

<p className="text-sm text-slate-500 mt-2">

Upload resume to apply faster.

</p>

</div>

<a

href="/candidate/profile"

className="
mt-5
flex
items-center
justify-center
gap-2
rounded-xl
bg-[#0D3B8E]
py-3
text-white
font-medium
"

>

<Upload size={18}/>

Upload Resume

</a>

</>

}

</div>

</div>

);

}