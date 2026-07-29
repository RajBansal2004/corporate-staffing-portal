export default function Loading() {
    return (
        <div className="p-8 animate-pulse space-y-6">

            <div className="h-56 rounded-3xl bg-slate-200"/>

            <div className="grid lg:grid-cols-4 gap-5">

                <div className="h-32 rounded-2xl bg-slate-200"/>

                <div className="h-32 rounded-2xl bg-slate-200"/>

                <div className="h-32 rounded-2xl bg-slate-200"/>

                <div className="h-32 rounded-2xl bg-slate-200"/>

            </div>

            <div className="grid lg:grid-cols-2 gap-6">

                <div className="h-80 rounded-2xl bg-slate-200"/>

                <div className="h-80 rounded-2xl bg-slate-200"/>

            </div>

        </div>
    );
}