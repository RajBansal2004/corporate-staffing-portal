"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function SidebarItem({ item,onNavigate }) {
  const pathname = usePathname();

  const hasChildren =
    item.children &&
    item.children.length > 0;

  const active =
    pathname === item.href ||
    item.children?.some((c) =>
      pathname.startsWith(c.href)
    );

  const [open, setOpen] =
    useState(active);

  useEffect(() => {
    if (active) {
      setOpen(true);
    }
  }, [active]);

  // ===================================
  // SIMPLE MENU
  // ===================================

  if (!hasChildren) {
    const Icon = item.icon;

    return (
      <Link
        href={item.href}
        onClick={onNavigate}
        className={`
relative
flex
items-center
gap-3

px-4
py-3

rounded-xl

transition-all
duration-300
group

${
  active
    ? `
bg-gradient-to-r
from-white
to-slate-100
text-[#0D3B8E]
shadow-lg
`
    : `
text-white/80
hover:bg-white/10
hover:text-white
`
}
`}
      >
        {active && (
          <span
            className="
absolute
left-0
top-2
bottom-2
w-1
rounded-r-full
bg-[#3B82F6]
"
          />
        )}

        <Icon
          size={20}
          className={`
transition-transform
duration-300

${
  active
    ? "scale-110"
    : "group-hover:scale-110"
}
`}
        />

        <span className="font-medium text-sm">
          {item.title}
        </span>
      </Link>
    );
  }

  // ===================================
  // PARENT MENU
  // ===================================

  const ParentIcon = item.icon;

  return (
    <div className="space-y-2">

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`
relative

w-full

flex
items-center
justify-between

rounded-xl

px-4
py-3

transition-all
duration-300

${
  active
    ? `
bg-white/10
text-white
`
    : `
text-white/80
hover:bg-white/10
hover:text-white
`
}
`}
      >
        {active && (
          <span
            className="
absolute
left-0
top-2
bottom-2
w-1
rounded-r-full
bg-[#3B82F6]
"
          />
        )}

        <div className="flex items-center gap-3">

          <ParentIcon
            size={20}
            className={`
transition-transform
duration-300

${open ? "scale-110" : ""}
`}
          />

          <span className="font-medium text-sm">

            {item.title}

          </span>

        </div>

        <ChevronDown
          size={18}
          className={`
transition-all
duration-300

${open ? "rotate-180" : ""}
`}
        />
      </button>

      {/* ============================ */}
      {/* CHILDREN */}
      {/* ============================ */}

      <div
        className={`
overflow-hidden
transition-all
duration-300

${
  open
    ? "max-h-[600px]"
    : "max-h-0"
}
`}
      >
        <div
          className="
ml-5

border-l
border-white/15

pl-4

space-y-1
"
        >
          {item.children.map((child) => {

            const ChildIcon =
              child.icon;

            const childActive =
              pathname === child.href;

            return (
              <Link
                key={child.href}
                href={child.href}
                onClick={onNavigate}
                className={`
relative

flex
items-center
gap-3

rounded-lg

px-3
py-2.5

transition-all
duration-300

${
  childActive
    ? `
bg-white
text-[#0D3B8E]
shadow-md
`
    : `
text-white/70
hover:bg-white/10
hover:text-white
`
}
`}
              >
                {childActive && (
                  <span
                    className="
absolute
left-2

h-2
w-2

rounded-full

bg-blue-500
"
                  />
                )}

                <div className="ml-3 flex items-center gap-3">

                  {ChildIcon && (
                    <ChildIcon size={16} />
                  )}

                  <span className="text-[13px] font-medium">
                    {child.title}
                  </span>

                </div>
              </Link>
            );
          })}
        </div>
      </div>

    </div>
  );
}