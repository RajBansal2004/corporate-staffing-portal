"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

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

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="h-20 flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="text-2xl font-bold text-[#0D3B8E]"
            >
              LOGO
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors duration-300 ${
                    isActive(item.href)
                      ? "text-[#0D3B8E]"
                      : "text-gray-700 hover:text-[#0D3B8E]"
                  }`}
                >
                  <span className="relative inline-block">
                    {item.name}

                    {isActive(item.href) && (
                      <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-[#0D3B8E] rounded-full" />
                    )}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Desktop Login */}
            <div className="hidden lg:block">
  <Link
    href="/login"
    className="
    inline-flex
    items-center
    justify-center
    bg-[#0D3B8E]
    hover:bg-[#082d6f]
    text-white
    px-5
    py-2.5
    rounded-md
    text-sm
    font-medium
    transition
    "
  >
    Login
  </Link>
</div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden p-2"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[999] lg:hidden transition-all duration-300 ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* Overlay */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer */}
        <div
          className={`absolute top-0 left-0 h-full w-[300px] bg-white shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="h-20 flex items-center justify-between px-6 border-b">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="text-2xl font-bold text-[#0D3B8E]"
            >
              LOGO
            </Link>

            <button onClick={() => setOpen(false)}>
              <X size={24} />
            </button>
          </div>

          {/* Drawer Menu */}
          <div className="p-4 flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 text-sm font-medium rounded-r-md transition-all ${
                  isActive(item.href)
                    ? "bg-blue-50 text-[#0D3B8E] border-l-4 border-[#0D3B8E]"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <Link
  href="/login"
  onClick={() => setOpen(false)}
  className="
  mt-4
  bg-[#0D3B8E]
  hover:bg-[#082d6f]
  text-white
  py-3
  rounded-md
  text-sm
  font-medium
  transition
  text-center
  block
  "
>
  Login
</Link>
          </div>
        </div>
      </div>
    </>
  );
}