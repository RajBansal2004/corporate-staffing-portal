import { ArrowUpRight } from "lucide-react";

export default function DashboardStatCard({

    title,

    value,

    icon: Icon,

    color = "blue",

    subtitle,

}) {

    const theme = {

        blue:{
            border:"hover:border-[#0D3B8E]",
            icon:"bg-[#EEF4FF] text-[#0D3B8E]",
            line:"bg-[#0D3B8E]"
        },

        green:{
            border:"hover:border-green-600",
            icon:"bg-green-50 text-green-600",
            line:"bg-green-600"
        },

        yellow:{
            border:"hover:border-amber-500",
            icon:"bg-amber-50 text-amber-600",
            line:"bg-amber-500"
        },

        red:{
            border:"hover:border-red-500",
            icon:"bg-red-50 text-red-600",
            line:"bg-red-500"
        }

    };

    return(

        <div
            className={`
            group
            relative
            overflow-hidden
            rounded-2xl
            border
            border-slate-200
            bg-white
            p-6
            transition-all
            duration-300
            ${theme[color].border}
            hover:shadow-[0_10px_30px_rgba(15,23,42,.08)]
            `}
        >

            {/* top */}

            <div className="flex items-start justify-between">

                <div>

                    <p className="text-sm text-slate-500">

                        {title}

                    </p>

                    <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">

                        {value ?? 0}

                    </h2>

                </div>

                <div
                    className={`
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-xl
                    transition-all
                    duration-300
                    group-hover:scale-105
                    ${theme[color].icon}
                    `}
                >

                    <Icon size={26}/>

                </div>

            </div>

            {/* footer */}

            <div className="mt-8 flex items-center justify-between">

                <div>

                    <div className="flex items-center gap-1 text-green-600">

                        <ArrowUpRight size={14}/>

                        <span className="text-xs font-semibold">

                            Active

                        </span>

                    </div>

                    <p className="mt-1 text-xs text-slate-400">

                        {subtitle}

                    </p>

                </div>

            </div>

            {/* animated line */}

            <div
                className="
                absolute
                bottom-0
                left-0
                h-1
                w-0
                transition-all
                duration-500
                group-hover:w-full
            "
            >

                <div
                    className={`
                    h-full
                    ${theme[color].line}
                    `}
                />

            </div>

        </div>

    );

}