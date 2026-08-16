"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function SidebarItem({ item, onNavigate, collapsed = false }) {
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
        title={collapsed ? item.title : undefined}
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

outline-none
focus-visible:ring-2
focus-visible:ring-[#3B82F6]
focus-visible:ring-offset-0

${collapsed ? "justify-center px-0" : ""}

${
  active
    ? `
bg-gradient-to-br
from-[#4338CA]
to-[#7C3AED]
text-white
shadow-lg
shadow-indigo-900/30
`
    : `
text-white/70
hover:bg-white/10
hover:text-white
`
}
`}
      >
        <Icon
          size={18}
          className={`
shrink-0
transition-transform
duration-300

${
  active
    ? "scale-110"
    : "group-hover:scale-110"
}
`}
        />

        {!collapsed && (
          <span className="truncate text-[13px] font-medium">
            {item.title}
          </span>
        )}
      </Link>
    );
  }

  // ===================================
  // COLLAPSED PARENT MENU (icon only)
  // ===================================

  if (collapsed) {
    const ParentIcon = item.icon;
    const firstHref = item.children[0]?.href || "#";

    return (
      <Link
        href={firstHref}
        onClick={onNavigate}
        title={item.title}
        className={`
flex
items-center
justify-center

rounded-xl

px-0
py-3

transition-all
duration-300

${
  active
    ? "bg-gradient-to-br from-[#4338CA] to-[#7C3AED] text-white shadow-lg shadow-indigo-900/30"
    : "text-white/70 hover:bg-white/10 hover:text-white"
}
`}
      >
        <ParentIcon size={18} />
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

border

px-4
py-3

transition-all
duration-300

outline-none
focus-visible:ring-2
focus-visible:ring-[#3B82F6]
focus-visible:ring-offset-0

${
  open
    ? `
border-[#8B5CF6]/50
bg-white/5
text-white
`
    : `
border-transparent
text-white/70
hover:bg-white/10
hover:text-white
`
}
`}
      >

        <div className="flex items-center gap-3">

          <ParentIcon
            size={18}
            className={`
transition-transform
duration-300

${open ? "scale-110" : ""}
`}
          />

          <span className="text-[13px] font-medium">

            {item.title}

          </span>

        </div>

        <ChevronDown
          size={16}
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
              pathname === child.href ||
              pathname.startsWith(`${child.href}/`);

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

outline-none
focus-visible:ring-2
focus-visible:ring-[#3B82F6]
focus-visible:ring-offset-0

${
  childActive
    ? `
bg-gradient-to-br
from-[#4338CA]
to-[#7C3AED]
text-white
shadow-md
shadow-indigo-900/30
`
    : `
text-white/70
hover:bg-white/10
hover:text-white
`
}
`}
              >

                <div className="flex items-center gap-3">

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