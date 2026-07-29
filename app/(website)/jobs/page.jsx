"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import PageBanner from "../../components/PageBanner";
import Pagination from "../../components/admin/common/Pagination";

import { getJobs } from "../../services/job.service";

import {
  Search,
  MapPin,
  Briefcase,
  Clock3,
} from "lucide-react";

export default function JobOpeningsPage() {

  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [total, setTotal] = useState(0);

  const [filters, setFilters] = useState({

    search: "",

    location: "",

    department: "",

    experience: ""

  });

  useEffect(() => {

    loadJobs();

  }, [page]);

  async function loadJobs() {

    try {

      setLoading(true);

      const res = await getJobs({

        page,

        limit: 10,

        search: filters.search,

        location: filters.location,

        department: filters.department,

        experience: filters.experience

      });

      setJobs(res.data || []);

      setTotal(res.pagination?.total || 0);

      setTotalPages(res.pagination?.totalPages || 1);

    }

    catch (err) {

      console.error(err);

    }

    finally {

      setLoading(false);

    }

  }

  return (

    <div className="min-h-screen">

      <div className="max-w-9xl mx-auto">

        <div className="overflow-hidden">

          <PageBanner

            title="Career Opportunities"

            image="/about-image.jpg"

            description="Join our growing team and build a rewarding career with exciting opportunities in recruitment, staffing, facility management, security services and corporate operations."

            breadcrumbs={[

              {

                label: "Home",

                href: "/",

              },

              {

                label: "Jobs",

              },

            ]}

          />

          {/* FILTER */}

          <div className="p-5 lg:px-14 px-4">

            <div className="border border-[#E5EAF3] rounded-lg p-4">

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">

                {/* SEARCH */}

                <div className="relative">

                  <Search

                    size={16}

                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"

                  />

                  <input

                    type="text"

                    value={filters.search}

                    placeholder="Search Job Title..."

                    onChange={(e) => {

                      setFilters({

                        ...filters,

                        search: e.target.value

                      });

                    }}

                    className="h-11 w-full border border-[#D7E2F2] rounded-md pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D3B8E]/20"

                  />

                </div>

                {/* LOCATION */}

                <input

                  type="text"

                  value={filters.location}

                  placeholder="Location"

                  onChange={(e) => {

                    setFilters({

                      ...filters,

                      location: e.target.value

                    });

                  }}

                  className="h-11 border border-[#D7E2F2] rounded-md px-3 text-sm"

                />

                {/* DEPARTMENT */}

                <input

                  type="text"

                  value={filters.department}

                  placeholder="Department"

                  onChange={(e) => {

                    setFilters({

                      ...filters,

                      department: e.target.value

                    });

                  }}

                  className="h-11 border border-[#D7E2F2] rounded-md px-3 text-sm"

                />

                {/* EXPERIENCE */}

                <input

                  type="text"

                  value={filters.experience}

                  placeholder="Experience"

                  onChange={(e) => {

                    setFilters({

                      ...filters,

                      experience: e.target.value

                    });

                  }}

                  className="h-11 border border-[#D7E2F2] rounded-md px-3 text-sm"

                />

                {/* SEARCH */}

                <button

                  onClick={() => {

                    setPage(1);

                    loadJobs();

                  }}

                  className="h-11 rounded-md bg-[#0D3B8E] text-white font-medium hover:bg-[#0A2F75]"

                >

                  Search

                </button>

              </div>

            </div>

          </div>

          {/* JOBS */}

          <div className="lg:px-14 px-4 pb-6">

            <div className="space-y-4">

              {loading ? (

                <div className="text-center py-16 text-gray-500">

                  Loading jobs...

                </div>

              ) : jobs.length === 0 ? (

                <div className="text-center py-16 text-gray-500">

                  No Jobs Found

                </div>

              ) : (

                jobs.map((job) => (
                  <div

                    key={job._id}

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

                      {/* LEFT */}

                      <div className="flex-1">

                        <h3 className="text-[20px] font-semibold text-[#111827]">

                          {job.title}

                        </h3>

                        <div className="flex flex-wrap gap-5 mt-3">

                          <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">

                            <Briefcase size={14} />

                            {job.department || "N/A"}

                          </div>

                          <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">

                            <MapPin size={14} />

                            {job.location || "N/A"}

                          </div>

                          <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">

                            <Clock3 size={14} />

                            Experience :

                            {job.experience

                              ? `${job.experience.min} - ${job.experience.max} Years`

                              : "Fresher"}

                          </div>

                        </div>

                        {job.description && (

                          <p className="mt-4 text-sm text-gray-600 line-clamp-2">

                            {typeof job.description === "string"
                              ? job.description
                              : ""}

                          </p>

                        )}

                      </div>

                      {/* RIGHT */}

                      <div className="flex gap-3">

                        <Link

                          href={`/jobs/${job._id}`}

                          className="
                          h-10
                          px-5
                          border
                          border-[#D7E2F2]
                          rounded-md
                          text-sm
                          font-medium
                          hover:bg-[#F8FAFC]
                          flex
                          items-center
                          justify-center
                          "

                        >

                          View Details

                        </Link>

                        <Link

                          href={`/candidate/login?redirect=/jobs/${job._id}`}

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
                          flex
                          items-center
                          justify-center
                          "

                        >

                          Apply Now

                        </Link>

                      </div>

                    </div>

                  </div>

                ))

              )}

            </div>

            {/* Pagination */}

            {!loading && jobs.length > 0 && (

              <div className="mt-8">

                <Pagination

                  currentPage={page}

                  totalPages={totalPages}

                  totalRecords={total}

                  perPage={10}

                  label="Jobs"

                  onPageChange={(p) => {

                    setPage(p);

                    window.scrollTo({

                      top: 0,

                      behavior: "smooth"

                    });

                  }}

                />

              </div>

            )}

          </div>

        </div>

      </div>

    </div>

  );

}