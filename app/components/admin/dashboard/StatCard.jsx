"use client";

export default function StatCard({
    title,
    value,
    icon: Icon,
    loading,
}) {
    return (
        <div
            className="
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-lg
                hover:border-[#0D3B8E]
            "
        >
            {/* Top */}
            <div className="flex items-center justify-between">

                <div className="flex-1">

                    <p className="text-sm font-medium text-slate-500">
                        Total {title}
                    </p>

                    <h2 className="mt-2 text-4xl font-bold text-slate-900">
                        {loading ? "--" : value}
                    </h2>

                </div>

                <div
                    className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-xl
                        bg-[#EEF4FF]
                    "
                >
                    <Icon
                        size={26}
                        className="text-[#0D3B8E]"
                    />
                </div>

            </div>

            {/* Bottom */}
            <div className="mt-5 flex items-center justify-between">

                <span className="text-sm text-slate-500">
                    Dashboard Data
                </span>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    Live
                </span>

            </div>
        </div>
    );
}