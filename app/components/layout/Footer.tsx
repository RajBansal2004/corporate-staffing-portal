"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const socialLinks = [
  {
    icon: FaFacebookF,
    href: "#",
  },
  {
    icon: FaInstagram,
    href: "#",
  },
  {
    icon: FaLinkedinIn,
    href: "#",
  },
  {
    icon: FaXTwitter,
    href: "#",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#081F49] text-white">

      {/* Decorative Background */}

      <div className="absolute -top-32 left-0 h-80 w-80 rounded-full bg-[#0D3B8E]/20 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-[#2563EB]/10 blur-[150px]" />

      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.15)_1px,transparent_1px)] bg-[size:35px_35px]" />

      {/* Top Border */}
      <div className="relative max-w-7xl mx-auto px-5 pt-8">

        {/* Footer Grid */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-14">

          {/* Company */}

          <div>

            <div className="flex items-center gap-4">

              <div
                className="
                flex

                h-16
                w-16

                items-center
                justify-center

                rounded-2xl

                bg-gradient-to-br
                from-[#0D3B8E]
                to-[#4F8EFF]

                text-2xl
                font-bold

                shadow-xl
                "
              >
                W
              </div>

              <div>

                <h3 className="text-3xl font-bold">
                  Workforce360
                </h3>

                <p className="text-blue-200 text-sm">
                  Staffing & Facility Solutions
                </p>

              </div>

            </div>

            <p className="mt-6 leading-8 text-blue-100">
              End-to-End Human Capital,
              Recruitment, Contract Staffing,
              Payroll, Facility Management,
              Security Services and Compliance
              Solutions across India.
            </p>

            {/* Social */}

            <div className="flex gap-3 mt-8">

              {socialLinks.map((item, index) => {

                const Icon = item.icon;

                return (

                  <Link
                    key={index}
                    href={item.href}

                    className="
                    flex

                    h-11
                    w-11

                    items-center
                    justify-center

                    rounded-full

                    border
                    border-white/10

                    bg-white/5

                    transition-all
                    duration-300

                    hover:bg-[#0D3B8E]
                    hover:-translate-y-1
                    hover:border-[#0D3B8E]
                    "
                  >

                    <Icon size={17} />

                  </Link>

                );

              })}

            </div>

          </div>
                    {/* Services */}

          <div>

            <h4 className="text-xl font-semibold">
              Our Services
            </h4>

            <div className="mt-3 h-1 w-14 rounded-full bg-[#4F8EFF]" />

            <ul className="mt-8 space-y-4">

              {[
                "Recruitment",
                "Contract Staffing",
                "Payroll Management",
                "Facility Management",
                "Security Services",
                "HR Consulting",
              ].map((item) => (

                <li key={item}>

                  <Link
                    href="#"
                    className="
                    group

                    flex
                    items-center
                    justify-between

                    text-blue-100

                    transition-all
                    duration-300

                    hover:text-white
                    "
                  >

                    <span>{item}</span>

                    <ArrowUpRight
                      size={16}
                      className="
                      opacity-0
                      -translate-x-2

                      transition-all
                      duration-300

                      group-hover:opacity-100
                      group-hover:translate-x-0
                      "
                    />

                  </Link>

                </li>

              ))}

            </ul>

          </div>

          {/* Quick Links */}

          <div>

            <h4 className="text-xl font-semibold">
              Quick Links
            </h4>

            <div className="mt-3 h-1 w-14 rounded-full bg-[#4F8EFF]" />

            <ul className="mt-8 space-y-4">

              {[
                {
                  title: "About Us",
                  href: "/about-us",
                },
                {
                  title: "Services",
                  href: "/services",
                },
                {
                  title: "Industries",
                  href: "/industries",
                },
                {
                  title: "Jobs",
                  href: "/jobs",
                },
                {
                  title: "Gallery",
                  href: "/gallery",
                },
                {
                  title: "Contact Us",
                  href: "/contact-us",
                },
              ].map((item) => (

                <li key={item.title}>

                  <Link
                    href={item.href}

                    className="
                    group

                    flex
                    items-center
                    justify-between

                    text-blue-100

                    transition-all
                    duration-300

                    hover:text-white
                    "
                  >

                    <span>{item.title}</span>

                    <ArrowUpRight
                      size={16}
                      className="
                      opacity-0
                      -translate-x-2

                      transition-all
                      duration-300

                      group-hover:opacity-100
                      group-hover:translate-x-0
                      "
                    />

                  </Link>

                </li>

              ))}

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h4 className="text-xl font-semibold">
              Contact Information
            </h4>

            <div className="mt-3 h-1 w-14 rounded-full bg-[#4F8EFF]" />

            <div className="mt-8 space-y-6">

              <div className="flex items-start gap-4">

                <div
                  className="
                  flex

                  h-12
                  w-12

                  shrink-0

                  items-center
                  justify-center

                  rounded-full

                  bg-white/10
                  "
                >
                  <MapPin size={18} />
                </div>

                <div>

                  <h5 className="font-semibold">
                    Office Address
                  </h5>

                  <p className="mt-2 text-blue-100 leading-7">
                    B-101 Sector 63,
                    Noida,
                    Uttar Pradesh,
                    India
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-4">

                <div
                  className="
                  flex

                  h-12
                  w-12

                  shrink-0

                  items-center
                  justify-center

                  rounded-full

                  bg-white/10
                  "
                >
                  <Mail size={18} />
                </div>

                <div>

                  <h5 className="font-semibold">
                    Email
                  </h5>

                  <p className="mt-2 text-blue-100">
                    info@workforce360.com
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-4">

                <div
                  className="
                  flex

                  h-12
                  w-12

                  shrink-0

                  items-center
                  justify-center

                  rounded-full

                  bg-white/10
                  "
                >
                  <Phone size={18} />
                </div>

                <div>

                  <h5 className="font-semibold">
                    Phone
                  </h5>

                  <p className="mt-2 text-blue-100">
                    +91 98765 43210
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>
                {/* Bottom */}

        <div
          className="
          mt-10

          border-t
          border-white/10

          pt-4

          flex
          flex-col
          lg:flex-row

          items-center
          justify-between

          gap-6
          "
        >

          {/* Copyright */}

          <p
            className="
            text-center
            lg:text-left

            text-sm
            leading-7

            text-blue-200
            "
          >
            © {new Date().getFullYear()} Workforce360.
            All Rights Reserved.

            <span className="hidden lg:inline mx-2">
              |
            </span>

            Designed & Developed by

            <span className="ml-2 font-semibold text-white">
              Workforce360
            </span>

          </p>

          {/* Links */}

          <div
            className="
            flex
            flex-wrap

            items-center
            justify-center

            gap-6

            text-sm
            "
          >

            <Link
              href="/privacy-policy"
              className="
              text-blue-200
              transition
              hover:text-white
              "
            >
              Privacy Policy
            </Link>

            <span className="text-white/20">
              •
            </span>

            <Link
              href="/terms-conditions"
              className="
              text-blue-200
              transition
              hover:text-white
              "
            >
              Terms & Conditions
            </Link>

            <span className="text-white/20">
              •
            </span>

            <Link
              href="/sitemap"
              className="
              text-blue-200
              transition
              hover:text-white
              "
            >
              Sitemap
            </Link>

          </div>

        </div>

      </div>

      {/* Back To Top */}

      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        className="
        fixed

        bottom-6
        right-6

        z-50

        flex

        h-14
        w-14

        items-center
        justify-center

        rounded-full

        bg-[#0D3B8E]

        shadow-[0_15px_35px_rgba(13,59,142,.30)]

        transition-all
        duration-300

        hover:-translate-y-1
        hover:bg-[#1147A7]
        "
      >

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>

      </button>

    </footer>
  );
}