"use client";

export default function BranchSearch({

value,

status,

onChange,

onStatusChange,

}){

return(

<div className="flex flex-col lg:flex-row gap-4">

<input

value={value}

onChange={(e)=>onChange(e.target.value)}

placeholder="Search Branch"

className="border border-slate-300 rounded-lg px-4 py-2 w-80"

/>

<select

value={status}

onChange={(e)=>

onStatusChange(e.target.value)

}

className="border rounded-lg px-4 py-2"

>

<option value="">

All Status

</option>

<option value="Active">

Active

</option>

<option value="Inactive">

Inactive

</option>

</select>

</div>

);

}
