"use client";

import {
    Eye,
    Pencil,
    UserPlus,
    FileText,
    MessageSquare,
    Folder,
    Repeat,
    Trash2,
} from "lucide-react";

export default function LeadActionMenu({
    lead,
    onView,
    onEdit,
    onAssign,
    onFollowup,
    onNotes,
    onFiles,
    onConvert,
    onDelete,
}) {
    const ActionButton = ({
        icon: Icon,
        title,
        onClick,
        className = "",
    }) => (
        <button
            type="button"
            title={title}
            onClick={onClick}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${className}`}
        >
            <Icon size={17} />
        </button>
    );

    return (
        <div className="flex flex-nowrap items-center justify-center gap-2 whitespace-nowrap">

            <ActionButton
                title="View Lead"
                icon={Eye}
                onClick={() => onView?.(lead)}
                className="border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
            />

            <ActionButton
                title="Edit Lead"
                icon={Pencil}
                onClick={() => onEdit?.(lead)}
                className="border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
            />

            <ActionButton
                title="Assign Executive"
                icon={UserPlus}
                onClick={() => onAssign?.(lead)}
                className="border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100"
            />
        

            <ActionButton
                title="Convert Lead"
                icon={FileText}
                onClick={() => onConvert?.(lead)}
                className="border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
            />

            <ActionButton
                title="Delete Lead"
                icon={Trash2}
                onClick={() => onDelete?.(lead)}
                className="border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
            />

        </div>
    );
}