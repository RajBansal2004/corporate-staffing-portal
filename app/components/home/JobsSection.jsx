"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ArrowRight,
  BriefcaseBusiness,
  MapPin,
  Building2,
  Clock3,
} from "lucide-react";

import { getJobs } from "../../services/job.service";

export default function JobsSection() {
  const router = useRouter();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLatestJobs();
  }, []);

  const fetchLatestJobs = async () => {
    try {
      const res = await getJobs({
        page: 1,
        limit: 3,
        sort: "-createdAt",
      });

      if (res.success) {
        setJobs(res.data || []);
      }
    } catch (error) {
      console.error("Failed to load jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = (jobId) => {
    try {
      const token = localStorage.getItem("accessToken");
      const userString = localStorage.getItem("user");

      if (!token || !userString) {
        router.push(`/candidate/login?redirect=/jobs/${jobId}`);
        return;
      }

      const user = JSON.parse(userString);

      if (user.role !== "candidate") {
        alert("Only candidates can apply for jobs.");
        router.push(`/candidate/login?redirect=/jobs/${jobId}`);
        return;
      }

      router.push(`/jobs/${jobId}`);
    } catch (err) {
      console.error(err);
      router.push(`/candidate/login?redirect=/jobs/${jobId}`);
    }
  };

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-3 text-[#0D3B8E] font-semibold">
            <div className="h-5 w-5 rounded-full border-2 border-[#0D3B8E] border-t-transparent animate-spin"></div>
            Loading latest jobs...
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="mb-10">

          <div className="flex justify-center">
            <span
              className="
                inline-flex
                items-center
                rounded-full
                border
                border-[#D7E6FF]
                bg-[#0D3B8E]
                px-5
                py-2
                text-sm
                font-semibold
                tracking-wide
                text-white
              "
            >
              CAREER OPPORTUNITIES
            </span>
          </div>

          <div
            className="
              mt-8
              flex
              flex-col
              gap-6
              lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >
            <h2
              className="
                text-4xl
                md:text-5xl
                font-bold
                text-[#0D3B8E]
                text-center
                lg:text-left
              "
            >
              Latest Job Openings
            </h2>

            <Link
              href="/jobs"
              className="
                inline-flex
                items-center
                justify-center
                gap-3
                self-center
                lg:self-auto
                rounded-xl
                border
                border-[#0D3B8E]
                bg-white
                px-7
                py-4
                font-semibold
                text-[#0D3B8E]
                transition-all
                duration-300
                hover:bg-[#0D3B8E]
                hover:text-white
                hover:-translate-y-1
                hover:shadow-[0_15px_35px_rgba(13,59,142,.18)]
              "
            >
              View All Jobs
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>
                {/* Jobs */}

        {jobs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-16 text-center">
            <BriefcaseBusiness
              size={50}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-5 text-2xl font-bold text-slate-700">
              No Jobs Available
            </h3>

            <p className="mt-2 text-slate-500">
              Currently there are no job openings available.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="
                  group
                  rounded-2xl
                  border
                  border-slate-300
                  bg-white
                  p-7
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#0D3B8E]
                  hover:shadow-[0_18px_40px_rgba(13,59,142,.08)]
                "
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                  {/* Left */}

                  <div className="flex gap-5">

                    <div
                      className="
                        flex
                        h-16
                        w-16
                        shrink-0
                        items-center
                        justify-center
                        rounded-2xl
                        bg-[#EEF4FF]
                        transition-all
                        duration-300
                        group-hover:bg-[#0D3B8E]
                      "
                    >
                      <BriefcaseBusiness
                        size={30}
                        className="
                          text-[#0D3B8E]
                          transition-all
                          duration-300
                          group-hover:text-white
                        "
                      />
                    </div>

                    <div>

                      <h3 className="text-2xl font-bold text-[#1E293B]">
                        {job.title}
                      </h3>

                      <div className="mt-4 flex flex-wrap gap-5">

                        <div className="flex items-center gap-2 text-slate-600">
                          <Building2 size={18} />
                          {job.department}
                        </div>

                        <div className="flex items-center gap-2 text-slate-600">
                          <MapPin size={18} />
                          {job.location}
                        </div>

                        <div className="flex items-center gap-2 text-slate-600">
                          <Clock3 size={18} />
                          {job.employmentType}
                        </div>

                      </div>

                    </div>

                  </div>

                  {/* Right */}

                  <button
                    onClick={() => handleApply(job._id)}
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-3
                      rounded-xl
                      border
                      border-[#0D3B8E]
                      px-7
                      py-3
                      font-semibold
                      text-[#0D3B8E]
                      transition-all
                      duration-300
                      hover:bg-[#0D3B8E]
                      hover:text-white
                    "
                  >
                    Apply Now
                    <ArrowRight size={18} />
                  </button>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}