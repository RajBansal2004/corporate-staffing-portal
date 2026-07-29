"use client";

import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  User,
  Shield,
  Briefcase,
} from "lucide-react"; import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Jobs", href: "/jobs" },
  { name: "Gallery", href: "/gallery" },
  { name: "Certifications", href: "/certifications" },
  { name: "Contact Us", href: "/contact-us" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileLoginOpen, setMobileLoginOpen] = useState(false);
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Header */}
      <header
        className="
  sticky
  top-0
  z-50
  bg-white/90
  backdrop-blur-xl
  border-b
  border-[#E8EEF7]
  shadow-[0_8px_30px_rgba(15,23,42,.05)]
"
      >
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">

          <div className="h-[82px] flex items-center justify-between">

            {/* Logo */}

            <Link
              href="/"
              className="flex items-center gap-3 group"
            >
              <div
                className="
    w-14
    h-14
    rounded-full
    overflow-hidden
    bg-white
    border-2
    border-[#0D3B8E]
    shadow-md
    flex
    items-center
    justify-center
    transition-all
    duration-300
    group-hover:scale-105
  "
              >
                <Image
                  src="/logo.png"
                  alt="SV Infratech Logo"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>

              <div>

                <h2 className="text-[21px] font-bold tracking-tight text-[#0D3B8E] leading-none">
                  SV INFRATECH
                </h2>

                <p className="text-[11px] uppercase tracking-[2px] text-slate-500 mt-1">
                  SERVICES PRIVATE LIMITED
                </p>

              </div>

            </Link>

            {/* Desktop Menu */}

            <nav
              className="
        hidden
        lg:flex
        items-center
        rounded-2xl
        px-2
        py-2
      "
            >
              {navLinks.map((item) => (

                <Link
                  key={item.href}
                  href={item.href}
                  className={`
            relative

            px-5
            py-3

            rounded-xl

            text-[15px]
            font-semibold

            transition-all
            duration-300

            ${isActive(item.href)
                      ? " text-[#0D3B8E]"
                      : "text-slate-600 hover:bg-white hover:text-[#0D3B8E]"
                    }
          `}
                >

                  {item.name}

                  {isActive(item.href) && (

                    <span
                      className="
                absolute

                left-4
                right-4

                bottom-1

                h-[3px]

                rounded-full

                bg-[#0D3B8E]
              "
                    />

                  )}

                </Link>

              ))}
            </nav>

            {/* Right */}

            <div className="hidden lg:flex items-center gap-4">
              <div
                className="relative"
                onMouseEnter={() => setLoginOpen(true)}
                onMouseLeave={() => setLoginOpen(false)}
              >
                {/* Login Button */}
                <button
                  className="
      flex items-center gap-2
      h-12 px-7
      rounded-xl
      bg-[#0D3B8E]
      text-white
      font-medium
      shadow-lg shadow-blue-200/50
      transition-all duration-300
      hover:bg-[#0A3178]
      hover:-translate-y-0.5
    "
                >
                  Login

                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${loginOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {/* Dropdown */}
                <div
                  className={`
      absolute right-0 top-full mt-4
      w-80
      rounded-2xl
      border border-slate-200/80
      bg-white/95
      backdrop-blur-xl
      shadow-[0_25px_70px_rgba(15,23,42,.18)]
      overflow-hidden
      transition-all duration-300
      origin-top-right
      ${loginOpen
                      ? "opacity-100 visible translate-y-0 scale-100"
                      : "opacity-0 invisible -translate-y-2 scale-95"
                    }
    `}
                >
                  {/* Arrow */}
                  <div className="absolute -top-2 right-8 h-4 w-4 rotate-45 border-l border-t border-slate-200 bg-white"></div>

                  {/* Header */}
                  <div className="px-6 pt-6 pb-4 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-900">
                      Login to Continue
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Choose your workspace
                    </p>
                  </div>

                  <div className="p-3">

                    {/* Candidate */}
                    <Link
                      href="/candidate/login"
                      className="group flex items-center gap-4 rounded-xl border border-transparent p-4 transition-all duration-300 hover:border-blue-100 hover:bg-slate-50 hover:shadow-md"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#0D3B8E] transition-all duration-300 group-hover:bg-[#0D3B8E] group-hover:text-white">
                        <User size={20} />
                      </div>

                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-800">
                          Candidate Portal
                        </h4>

                        <p className="text-sm text-slate-500">
                          Apply & track jobs
                        </p>
                      </div>

                      <span className="text-xl text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0D3B8E]">
                        →
                      </span>
                    </Link>

                    {/* Employee */}
                    <Link
                      href="/employee/login"
                      className="group mt-2 flex items-center gap-4 rounded-xl border border-transparent p-4 transition-all duration-300 hover:border-blue-100 hover:bg-slate-50 hover:shadow-md"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#0D3B8E] transition-all duration-300 group-hover:bg-[#0D3B8E] group-hover:text-white">
                        <Briefcase size={20} />
                      </div>

                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-800">
                          Employee Portal
                        </h4>

                        <p className="text-sm text-slate-500">
                          Payroll & Dashboard
                        </p>
                      </div>

                      <span className="text-xl text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0D3B8E]">
                        →
                      </span>
                    </Link>

                    {/* Admin */}
                    <Link
                      href="/admin/login"
                      className="group mt-2 flex items-center gap-4 rounded-xl border border-transparent p-4 transition-all duration-300 hover:border-blue-100 hover:bg-slate-50 hover:shadow-md"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#0D3B8E] transition-all duration-300 group-hover:bg-[#0D3B8E] group-hover:text-white">
                        <Shield size={20} />
                      </div>

                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-800">
                          Admin Portal
                        </h4>

                        <p className="text-sm text-slate-500">
                          Recruitment Management
                        </p>
                      </div>

                      <span className="text-xl text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0D3B8E]">
                        →
                      </span>
                    </Link>

                  </div>
                </div>
              </div>

            </div>

            {/* Mobile */}

            <button
              onClick={() => setOpen(true)}
              className="
        lg:hidden

        w-11
        h-11

        rounded-xl

        border
        border-[#E8EEF7]

        flex
        items-center
        justify-center

        bg-white

        hover:bg-[#EEF4FF]

        transition
      "
            >
              <Menu
                size={24}
                className="text-[#0D3B8E]"
              />
            </button>

          </div>

        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[999] lg:hidden ${open ? "visible" : "invisible"
          }`}
      >
        {/* Overlay */}

        <div
          onClick={() => setOpen(false)}
          className={`
      absolute
      inset-0
      bg-slate-900/60
      backdrop-blur-sm
      transition-all
      duration-300
      ${open ? "opacity-100" : "opacity-0"}
    `}
        />

        {/* Drawer */}

        <aside
          className={`
      absolute
      left-0
      top-0
      h-full
      w-[320px]
      max-w-[85vw]

      bg-white

      shadow-[0_20px_60px_rgba(15,23,42,.20)]

      transition-all
      duration-500

      flex
      flex-col

      ${open
              ? "translate-x-0"
              : "-translate-x-full"
            }
    `}
        >
          {/* Header */}

          <div
            className="
      relative

      px-6
      py-6

      bg-[#0D3B8E]

      text-white
      "
          >
            <div className="flex items-center justify-between">

              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3"
              >
                <div
                  className="
           w-12
    h-12
    rounded-full
    overflow-hidden
    bg-white
    flex
    items-center
    justify-center
    p-1
    shadow-md
            "
                >
                  <Image
                    src="/logo.png"
                    alt="SV Infratech Logo"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div>

                  <h3 className="text-lg font-bold">
                    SV INFRATECH
                  </h3>

                  <p className="text-xs text-white/80">
                    SERVICES PRIVATE LIMITED
                  </p>

                </div>

              </Link>

              <button
                onClick={() => setOpen(false)}
                className="
          w-10
          h-10

          rounded-xl

          bg-white/15

          hover:bg-white/25

          transition

          flex
          items-center
          justify-center
          "
              >
                <X size={22} />
              </button>

            </div>
          </div>

          {/* Navigation */}

          <div className="flex-1 overflow-y-auto p-4">

            <nav className="space-y-2">

              {navLinks.map((item) => (

                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`
              flex
              items-center

              px-5
              py-3.5

              rounded-xl

              font-medium

              transition-all
              duration-300

              ${isActive(item.href)
                      ? `
                  bg-[#EEF4FF]

                  text-[#0D3B8E]

                  shadow-sm

                  border-l-4
                  border-[#0D3B8E]
                  `
                      : `
                  text-slate-700

                  hover:bg-slate-50

                  hover:text-[#0D3B8E]

                  hover:translate-x-1
                  `
                    }
            `}
                >
                  {item.name}
                </Link>

              ))}

            </nav>

          </div>

          <div className="border-t border-[#EEF2F7] p-5">

            <button
              onClick={() => setMobileLoginOpen(!mobileLoginOpen)}
              className="
      w-full
      flex
      items-center
      justify-between
      rounded-xl
      bg-[#0D3B8E]
      text-white
      px-5
      py-3.5
      font-semibold
      transition-all
      duration-300
    "
            >
              <span>Login</span>

              <ChevronDown
                size={20}
                className={`transition-transform duration-300 ${mobileLoginOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            <div
              className={`
      overflow-hidden
      transition-all
      duration-300
      ${mobileLoginOpen
                  ? "max-h-72 mt-3 opacity-100"
                  : "max-h-0 opacity-0"
                }
    `}
            >
              <div className="space-y-2">

                <Link
                  href="/candidate/login"
                  onClick={() => setOpen(false)}
                  className="
          flex
          items-center
          gap-3
          rounded-xl
          p-4
          bg-slate-50
          hover:bg-[#EEF4FF]
          transition
        "
                >
                  <User size={18} className="text-[#0D3B8E]" />
                  <span className="font-medium">Candidate Portal</span>
                </Link>

                <Link
                  href="/employee/login"
                  onClick={() => setOpen(false)}
                  className="
          flex
          items-center
          gap-3
          rounded-xl
          p-4
          bg-slate-50
          hover:bg-[#EEF4FF]
          transition
        "
                >
                  <Briefcase size={18} className="text-[#0D3B8E]" />
                  <span className="font-medium">Employee Portal</span>
                </Link>

                <Link
                  href="/admin/login"
                  onClick={() => setOpen(false)}
                  className="
          flex
          items-center
          gap-3
          rounded-xl
          p-4
          bg-slate-50
          hover:bg-[#EEF4FF]
          transition
        "
                >
                  <Shield size={18} className="text-[#0D3B8E]" />
                  <span className="font-medium">Admin Portal</span>
                </Link>

              </div>
            </div>

          </div>

        </aside>
      </div>
    </>
  );
}