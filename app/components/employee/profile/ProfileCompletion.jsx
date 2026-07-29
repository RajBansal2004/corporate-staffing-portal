"use client";

export default function ProfileCompletion({
    employee
}) {

    let completed = 0;

    const fields = [

        employee.profileImage,

        employee.user?.email,

        employee.mobile,

        employee.department,

        employee.designation,

        employee.gender,

        employee.dob,

        employee.bankName,

        employee.accountNumber,

        employee.ifsc,

        employee.currentAddress,

        employee.emergencyContact

    ];

    fields.forEach(field=>{

        if(field)
            completed++;

    });

    const percent = Math.round(

        completed / fields.length * 100

    );

    return (

        <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

                <div>

                    <h3 className="text-lg font-bold">

                        Profile Completion

                    </h3>

                    <p className="mt-1 text-sm text-slate-500">

                        Complete your profile information.

                    </p>

                </div>

                <span className="text-2xl font-bold text-blue-600">

                    {percent}%

                </span>

            </div>

            <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-200">

                <div

                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-700"

                    style={{

                        width:`${percent}%`

                    }}

                />

            </div>

        </div>

    );

}