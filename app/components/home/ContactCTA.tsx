"use client";

import { ArrowRight, PhoneCall } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden py-6">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-r from-[#0D3B8E] via-[#1147A7] to-[#0D3B8E]" />

      {/* Decorative Circles */}

      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#5F96FF]/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5">

        <div
          className="
          rounded-[36px]
          border
          border-white/15
          bg-white/5
          backdrop-blur-xl

          px-8
          py-6

          md:px-16

          text-center
          "
        >

          {/* Badge */}

          <span
            className="
            inline-flex
            items-center

            rounded-full

            border
            border-white/20

            bg-white/10

            px-5
            py-2

            text-sm
            font-semibold
            tracking-wider

            text-white
            "
          >
            GET STARTED TODAY
          </span>

          {/* Heading */}

          <h2
            className="
            mt-4

            text-2xl
            md:text-3xl
            lg:text-4xl

            font-bold
            leading-tight

            text-white
            "
          >
            Ready To Build
            Your Workforce?
          </h2>

          {/* Description */}

          <p
            className="
            mx-auto
            mt-7
            max-w-3xl

            text-lg
            

            leading-8

            text-blue-100
            "
          >
            Partner with us for Recruitment, Contract Staffing,
            Payroll Management, Facility Management, Security
            Services and Complete HR Outsourcing Solutions
            across India.
          </p>

          {/* Buttons */}

          <div
            className="
            mt-12

            flex
            flex-col
            sm:flex-row

            items-center
            justify-center

            gap-5
            "
          >

            <button
              className="
              inline-flex
              items-center
              gap-3

              rounded-xl

              bg-white

              px-8
              py-4

              font-semibold

              text-[#0D3B8E]

              shadow-xl

              transition-all
              duration-300

              hover:-translate-y-1
              hover:shadow-2xl
              "
            >
              Request Proposal

              <ArrowRight size={18} />
            </button>

            <button
              className="
              inline-flex
              items-center
              gap-3

              rounded-xl

              border
              border-white/30

              bg-white/10

              px-8
              py-4

              font-semibold

              text-white

              backdrop-blur

              transition-all
              duration-300

              hover:bg-white
              hover:text-[#0D3B8E]
              "
            >
              <PhoneCall size={18} />

              Contact Us
            </button>

          </div>

          {/* Bottom */}

          <div
            className="
            mt-10

            flex
            flex-wrap

            items-center
            justify-center

            gap-6

            text-sm

            text-blue-100
            "
          >
            <span>✔ Free Consultation</span>
            <span>✔ PAN India Services</span>
            <span>✔ 24×7 Support</span>
            <span>✔ Trusted by 150+ Clients</span>
          </div>

        </div>

      </div>

    </section>
  );
}