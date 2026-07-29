"use client";

const variants = {
  Active: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
  },

  Inactive: {
    bg: "bg-red-50",
    text: "text-red-600",
    dot: "bg-red-500",
  },

  Pending: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },

  Approved: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    dot: "bg-blue-500",
  },

  Rejected: {
    bg: "bg-red-50",
    text: "text-red-600",
    dot: "bg-red-500",
  },

  Open: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
  },

  Closed: {
    bg: "bg-slate-100",
    text: "text-slate-700",
    dot: "bg-slate-500",
  },

  Interview: {
    bg: "bg-violet-50",
    text: "text-violet-700",
    dot: "bg-violet-500",
  },

  Selected: {
    bg: "bg-green-50",
    text: "text-green-700",
    dot: "bg-green-500",
  },

  Joined: {
    bg: "bg-cyan-50",
    text: "text-cyan-700",
    dot: "bg-cyan-500",
  },

  Paid: {
    bg: "bg-green-50",
    text: "text-green-700",
    dot: "bg-green-500",
  },

  Unpaid: {
    bg: "bg-red-50",
    text: "text-red-600",
    dot: "bg-red-500",
  },
};

export default function StatusBadge({
  status,
}) {
  const style =
    variants[status] || {
      bg: "bg-slate-100",
      text: "text-slate-700",
      dot: "bg-slate-500",
    };

  return (
    <span
      className={`
      inline-flex
      items-center
      gap-2

      rounded-md

      px-3.5
      py-1.5

      text-xs
      font-semibold

      ${style.bg}
      ${style.text}
      `}
    >
      <span
        className={`
        h-2.5
        w-2.5
        rounded-full
        ${style.dot}
        `}
      />

      {status}
    </span>
  );
}