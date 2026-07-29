
import {
    MapPin,
    Phone,
    Mail,
    Clock3,
} from "lucide-react";
import {
    FaFacebookF,
    FaLinkedinIn,
    FaTwitter,
    FaInstagram,
} from "react-icons/fa";

import Image from "next/image";

export default function ContactPage() {
    return (
        <div className=" min-h-screen">
          <section className="relative overflow-hidden">
                  <div className="absolute inset-0">
                    <Image
                      src="/about-image.jpg"
                      alt="About Banner"
                      fill
                      priority
                      className="object-cover"
                    />
          
                    <div className="absolute inset-0 bg-[#071B45]/75" />
          
                    <div className="absolute inset-0 bg-gradient-to-r from-[#081F49]/90 via-[#081F49]/75 to-transparent" />
          
                  </div>
          
                  <div className="relative max-w-7xl mx-auto ">
          
                    <div className="min-h-[120px] flex p-6">
          
                      <div className="max-w-3xl">
                        <h1
                          className="
                    text-2xl
                    md:text-3xl
                    font-bold
                    text-white
                    "
                        >
                          Contact Us
                        </h1>
                        <div
                          className="
                    mt-5
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-white/10
                    backdrop-blur-xl
                    px-5
                    py-3
                    text-sm
                    text-blue-100
                    "
                        >
                          <span>Home</span>
          
                          <span className="text-white">›</span>
          
                          <span className="font-semibold text-white">
                            Contact Us
                          </span>
                        </div>
          
                        <p
                          className="
                    mt-6
                    max-w-2xl
                    text-sm
                    leading-6
                    text-blue-100
                    "
                        >
                          Delivering trusted manpower, recruitment, staffing,
                          payroll and facility management solutions with
                          excellence, compliance and long-term client partnerships.
                        </p>
          
                      </div>
          
                    </div>
          
                  </div>
          
                </section>
            <div className="max-w-9xl mx-auto lg:px-6 px-2">

                <div className="bg-white overflow-hidden">
                    {/* Content */}

                    <div className="p-6 md:p-8">

                        <div className="grid lg:grid-cols-2 gap-10">

                            {/* LEFT SIDE */}

                            <div>

                                <div className="
    bg-white
    border border-[#E5EAF3]
    rounded-3xl
    p-6
    shadow-sm
  ">

                                    <h2 className="text-[24px] font-semibold text-[#111827] mb-2">
                                        Get In Touch
                                    </h2>

                                    <div className="
      flex gap-4 mb-4
      p-2
      rounded-2xl
      bg-[#F8FAFC]
      border border-[#EEF2F7]
      hover:shadow-md
      transition-all
    ">
                                        <div className="
        w-12 h-12
        rounded-xl
        bg-[#EDF4FF]
        flex items-center justify-center
        shrink-0
      ">
                                            <MapPin size={20} className="text-[#0D3B8E]" />
                                        </div>

                                        <div>
                                            <h4 className="font-semibold text-[#111827]">
                                                Corporate Office
                                            </h4>

                                            <p className="text-sm text-[#6B7280] mt-1 leading-6">
                                                123 Business Park, Sector 62,
                                                <br />
                                                Noida, Uttar Pradesh - 201301
                                            </p>
                                        </div>
                                    </div>

                                    {/* PHONE */}

                                    <div className="
      flex gap-4 mb-4
      p-2
      rounded-2xl
      bg-[#F8FAFC]
      border border-[#EEF2F7]
      hover:shadow-md
      transition-all
    ">
                                        <div className="
        w-12 h-12
        rounded-xl
        bg-[#EDF4FF]
        flex items-center justify-center
      ">
                                            <Phone size={20} className="text-[#0D3B8E]" />
                                        </div>

                                        <div>
                                            <h4 className="font-semibold">Phone</h4>
                                            <p className="text-sm text-[#6B7280]">
                                                +91 98765 43210
                                            </p>
                                        </div>
                                    </div>

                                    {/* EMAIL */}

                                    <div className="
      flex gap-4 mb-4
      p-2
      rounded-2xl
      bg-[#F8FAFC]
      border border-[#EEF2F7]
      hover:shadow-md
      transition-all
    ">
                                        <div className="
        w-12 h-12
        rounded-xl
        bg-[#EDF4FF]
        flex items-center justify-center
      ">
                                            <Mail size={20} className="text-[#0D3B8E]" />
                                        </div>

                                        <div>
                                            <h4 className="font-semibold">Email</h4>
                                            <p className="text-sm text-[#6B7280]">
                                                info@company.com
                                            </p>
                                        </div>
                                    </div>

                                    {/* HOURS */}

                                    <div className="
      flex gap-4
      p-2
      rounded-2xl
      bg-[#F8FAFC]
      border border-[#EEF2F7]
      hover:shadow-md
      transition-all
    ">
                                        <div className="
        w-12 h-12
        rounded-xl
        bg-[#EDF4FF]
        flex items-center justify-center
      ">
                                            <Clock3 size={20} className="text-[#0D3B8E]" />
                                        </div>

                                        <div>
                                            <h4 className="font-semibold">
                                                Working Hours
                                            </h4>

                                            <p className="text-sm text-[#6B7280]">
                                                Mon - Sat : 9:00 AM to 6:00 PM
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3 mt-3">

                                        {/* SAME ICONS */}

                                        <a
                                            href="#"
                                            className="
        w-10 h-10 rounded-full
        bg-[#1877F2]
        text-white
        flex items-center justify-center
        hover:scale-110
        transition-all
        "
                                        >
                                            <FaFacebookF size={16} />
                                        </a>

                                        <a
                                            href="#"
                                            className="
        w-10 h-10 rounded-full
        bg-[#0077B5]
        text-white
        flex items-center justify-center
        hover:scale-110
        transition-all
        "
                                        >
                                            <FaLinkedinIn size={16} />
                                        </a>

                                        <a
                                            href="#"
                                            className="
        w-10 h-10 rounded-full
        bg-[#1DA1F2]
        text-white
        flex items-center justify-center
        hover:scale-110
        transition-all
        "
                                        >
                                            <FaTwitter size={16} />
                                        </a>

                                        <a
                                            href="#"
                                            className="
        w-10 h-10 rounded-full
        bg-[#E4405F]
        text-white
        flex items-center justify-center
        hover:scale-110
        transition-all
        "
                                        >
                                            <FaInstagram size={16} />
                                        </a>

                                    </div>
                                    <div className="
    mt-5
    overflow-hidden
    rounded-3xl
    border border-[#E5EAF3]
    shadow-sm
  ">
                                        <iframe
                                            src="https://www.google.com/maps?q=Sector+62+Noida&output=embed"
                                            className="w-full h-[280px]"
                                            loading="lazy"
                                            title="Google Map"
                                        />
                                    </div>
                                </div>

                                {/* MAP */}



                            </div>

                            {/* RIGHT SIDE */}

                            <div
                                className="
  bg-white
  rounded-3xl
  border border-[#E5EAF3]
  overflow-hidden
  shadow-sm
  "
                            >

                                <div className="
    bg-gradient-to-r
    from-[#0D3B8E]
    to-[#1D4ED8]
    px-8 py-6
    text-white
  ">

                                    <h2 className="text-[24px] font-semibold">
                                        Send Us a Message
                                    </h2>

                                    <p className="text-blue-100 text-sm mt-2">
                                        Let's discuss your staffing and facility management requirements.
                                    </p>

                                </div>

                                <div className="p-8">
                                    {/* FORM */}

                                    <form className="space-y-4">

                                        <div className="grid gap-4">

                                            <input
                                                type="text"
                                                placeholder="Your Name"
                                                className="
          w-full h-12
          bg-[#F8FAFC]
          border border-[#D9E2F2]
          rounded-xl
          px-4
          outline-none
          focus:ring-4
          focus:ring-blue-100
          focus:border-[#0D3B8E]
          "
                                            />

                                            <input
                                                type="text"
                                                placeholder="Company Name"
                                                className="w-full h-12 bg-[#F8FAFC] border border-[#D9E2F2] rounded-xl px-4"
                                            />

                                        </div>

                                        <div className="grid gap-4">

                                            <input
                                                type="email"
                                                placeholder="Email Address"
                                                className="w-full h-12 bg-[#F8FAFC] border border-[#D9E2F2] rounded-xl px-4"
                                            />

                                            <input
                                                type="text"
                                                placeholder="Phone Number"
                                                className="w-full h-12 bg-[#F8FAFC] border border-[#D9E2F2] rounded-xl px-4"
                                            />

                                        </div>

                                        <textarea
                                            rows={6}
                                            placeholder="Requirement / Message"
                                            className="
        w-full
        bg-[#F8FAFC]
        border border-[#D9E2F2]
        rounded-xl
        p-4
        resize-none
        "
                                        />

                                        <button
                                            className="
        w-full
        h-12
        rounded-xl
        bg-gradient-to-r
        from-[#0D3B8E]
        to-[#1D4ED8]
        text-white
        font-semibold
        shadow-lg
        hover:scale-[1.01]
        transition-all
        "
                                        >
                                            Submit Message
                                        </button>

                                    </form>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}