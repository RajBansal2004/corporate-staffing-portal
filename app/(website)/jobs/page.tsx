import {
  Search,
  MapPin,
  Briefcase,
  Clock3,
} from "lucide-react";

export default function JobOpeningsPage() {
  const jobs = [
    {
      title: "HR Executive",
      department: "Human Resources",
      location: "Noida, UP",
      experience: "2 - 4 Years",
    },
    {
      title: "Security Supervisor",
      department: "Security Services",
      location: "Delhi NCR",
      experience: "3 - 5 Years",
    },
    {
      title: "Accounts Assistant",
      department: "Accounts & Finance",
      location: "Gurugram, HR",
      experience: "1 - 3 Years",
    },
  ];

  return (
    <div className="min-h-screen">

      <div className="max-w-9xl mx-auto">

        <div className=" overflow-hidden">

          {/* PAGE TITLE */}

          <div className="text-center py-8  bg-[#f5f8fc]">
            <h1
              className="
              text-[28px]
              md:text-[32px]
              font-semibold
              text-[#111827]
              "
            >
              Job Openings
            </h1>
          </div>

          {/* FILTER SECTION */}

          <div className="p-5 lg:px-14 px-4">

            <div
              className="
              border
              border-[#E5EAF3]
              rounded-lg
              p-4
              "
            >
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">

                <div className="relative">

                  <Search
                    size={16}
                    className="
                    absolute
                    left-3
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    "
                  />

                  <input
                    type="text"
                    placeholder="Search job title..."
                    className="
                    h-11
                    w-full
                    border
                    border-[#D7E2F2]
                    rounded-md
                    pl-10
                    pr-3
                    text-sm
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#0D3B8E]/20
                    "
                  />
                </div>

                <select
                  className="
                  h-11
                  border
                  border-[#D7E2F2]
                  rounded-md
                  px-3
                  text-sm
                  "
                >
                  <option>All Locations</option>
                </select>

                <select
                  className="
                  h-11
                  border
                  border-[#D7E2F2]
                  rounded-md
                  px-3
                  text-sm
                  "
                >
                  <option>All Departments</option>
                </select>

                <select
                  className="
                  h-11
                  border
                  border-[#D7E2F2]
                  rounded-md
                  px-3
                  text-sm
                  "
                >
                  <option>All Experience</option>
                </select>

                <button
                  className="
                  h-11
                  bg-[#0D3B8E]
                  text-white
                  rounded-md
                  text-sm
                  font-medium
                  hover:bg-[#0A2F75]
                  transition
                  "
                >
                  Search
                </button>

              </div>
            </div>

          </div>

          {/* JOB LIST */}

          <div className="lg:px-14 px-4 pb-6 ">

            <div className="space-y-4">

              {jobs.map((job, index) => (
                <div
                  key={index}
                  className="
                  bg-white
                  border
                  border-[#E5EAF3]
                  rounded-xl
                  p-5
                  hover:shadow-lg
                  hover:border-[#0D3B8E]/20
                  transition-all
                  duration-300
                  "
                >

                  <div
                    className="
                    flex
                    flex-col
                    lg:flex-row
                    lg:items-center
                    lg:justify-between
                    gap-5
                    "
                  >

                    {/* LEFT SIDE */}

                    <div>

                      <h3
                        className="
                        text-[20px]
                        font-semibold
                        text-[#111827]
                        "
                      >
                        {job.title}
                      </h3>

                      <div
                        className="
                        flex
                        flex-wrap
                        gap-5
                        mt-3
                        "
                      >

                        <div
                          className="
                          flex
                          items-center
                          gap-2
                          text-[13px]
                          text-[#6B7280]
                          "
                        >
                          <Briefcase size={14} />
                          {job.department}
                        </div>

                        <div
                          className="
                          flex
                          items-center
                          gap-2
                          text-[13px]
                          text-[#6B7280]
                          "
                        >
                          <MapPin size={14} />
                          {job.location}
                        </div>

                        <div
                          className="
                          flex
                          items-center
                          gap-2
                          text-[13px]
                          text-[#6B7280]
                          "
                        >
                          <Clock3 size={14} />
                          Experience : {job.experience}
                        </div>

                      </div>

                    </div>

                    {/* RIGHT SIDE */}

                    <div className="flex gap-3">

                      <button
                        className="
                        h-10
                        px-5
                        border
                        border-[#D7E2F2]
                        rounded-md
                        text-sm
                        font-medium
                        hover:bg-[#F8FAFC]
                        "
                      >
                        View Details
                      </button>

                      <button
                        className="
                        h-10
                        px-5
                        rounded-md
                        bg-[#0D3B8E]
                        text-white
                        text-sm
                        font-medium
                        hover:bg-[#0A2F75]
                        transition
                        "
                      >
                        Apply Now
                      </button>

                    </div>

                  </div>

                </div>
              ))}

            </div>

            {/* PAGINATION */}

            <div
              className="
              flex
              justify-center
              items-center
              gap-2
              mt-10
              "
            >

              <button
                className="
                w-9
                h-9
                rounded-md
                bg-[#0D3B8E]
                text-white
                font-medium
                "
              >
                1
              </button>

              {[2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className="
                  w-9
                  h-9
                  rounded-md
                  border
                  border-[#E5EAF3]
                  text-[#6B7280]
                  hover:bg-[#F8FAFC]
                  "
                >
                  {page}
                </button>
              ))}

              <span className="px-2 text-gray-400">
                ...
              </span>

              <button
                className="
                w-9
                h-9
                rounded-md
                border
                border-[#E5EAF3]
                "
              >
                10
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}