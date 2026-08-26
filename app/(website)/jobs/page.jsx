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
  ArrowRight,
  Building2,
  Users,
  CalendarDays,
  SlidersHorizontal,
  X,
} from "lucide-react";


export default function JobOpeningsPage() {

  // =====================================================
  // STATE
  // =====================================================

  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [total, setTotal] = useState(0);

  const [filters, setFilters] = useState({
    search: "",
    location: "",
    department: "",
    experience: "",
  });

  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    location: "",
    department: "",
    experience: "",
  });


  // =====================================================
  // LOAD JOBS
  // =====================================================

  useEffect(() => {

    loadJobs();

  }, [page, appliedFilters]);


  async function loadJobs() {

    try {

      setLoading(true);

      const res = await getJobs({

        page,

        limit: 10,

        search: appliedFilters.search,

        location: appliedFilters.location,

        department: appliedFilters.department,

        experience: appliedFilters.experience,

      });


      setJobs(
        Array.isArray(res?.data)
          ? res.data
          : []
      );


      setTotal(
        Number(
          res?.pagination?.total || 0
        )
      );


      setTotalPages(
        Number(
          res?.pagination?.totalPages || 1
        )
      );

    } catch (err) {

      console.error(
        "GET PUBLIC JOBS ERROR:",
        err
      );

      setJobs([]);

      setTotal(0);

      setTotalPages(1);

    } finally {

      setLoading(false);

    }

  }


  // =====================================================
  // FILTER CHANGE
  // =====================================================

  const handleFilterChange = (
    field,
    value
  ) => {

    setFilters(
      (prev) => ({
        ...prev,
        [field]: value,
      })
    );

  };


  // =====================================================
  // APPLY FILTERS
  // =====================================================

  const handleSearch = () => {

    setPage(1);

    setAppliedFilters({
      ...filters,
    });

  };


  // =====================================================
  // CLEAR FILTERS
  // =====================================================

  const handleClearFilters = () => {

    const emptyFilters = {
      search: "",
      location: "",
      department: "",
      experience: "",
    };


    setFilters(
      emptyFilters
    );

    setAppliedFilters(
      emptyFilters
    );

    setPage(1);

  };


  // =====================================================
  // ENTER KEY
  // =====================================================

  const handleKeyDown = (e) => {

    if (e.key === "Enter") {

      handleSearch();

    }

  };


  // =====================================================
  // ACTIVE FILTER CHECK
  // =====================================================

  const hasFilters =
    Object.values(filters).some(
      (value) =>
        String(value).trim() !== ""
    );


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <div className="min-h-screen bg-[#F8FAFC]">

      {/* =================================================
          PAGE BANNER
      ================================================= */}

      <PageBanner

        title="Career Opportunities"

        image="/about-image.jpg"

        description="
          Join our growing team and build a rewarding career
          with exciting opportunities in recruitment, staffing,
          facility management, security services and corporate operations.
        "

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


      {/* =================================================
          MAIN
      ================================================= */}

      <main
        className="
          mx-auto
          max-w-7xl
          px-4
          py-8
          sm:py-10
          lg:px-8
          lg:py-12
        "
      >

        {/* =================================================
            TOP INTRO
        ================================================= */}

        <div
          className="
            mb-7
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-end
            sm:justify-between
          "
        >

          <div>

            <div
              className="
                mb-2
                flex
                items-center
                gap-2
                text-xs
                font-bold
                uppercase
                tracking-[0.14em]
                text-[#0D3B8E]
              "
            >

              <span
                className="
                  h-1.5
                  w-1.5
                  rounded-full
                  bg-[#2563EB]
                "
              />

              Open Positions

            </div>


            <h2
              className="
                text-2xl
                font-extrabold
                tracking-tight
                text-slate-900
                sm:text-3xl
              "
            >
              Find Your Next Opportunity
            </h2>


            <p
              className="
                mt-2
                max-w-2xl
                text-sm
                leading-6
                text-slate-500
              "
            >
              Explore current job openings and find a
              position that matches your skills, experience
              and career goals.
            </p>

          </div>


          {/* TOTAL JOBS */}

          <div
            className="
              inline-flex
              w-fit
              items-center
              gap-2
              rounded-full
              border
              border-slate-200
              bg-white
              px-4
              py-2
              shadow-sm
            "
          >

            <Briefcase
              size={15}
              className="text-[#0D3B8E]"
            />

            <span
              className="
                text-sm
                font-semibold
                text-slate-700
              "
            >
              {total.toLocaleString()}
            </span>

            <span
              className="
                text-sm
                text-slate-400
              "
            >
              Jobs Available
            </span>

          </div>

        </div>


        {/* =================================================
            FILTER CARD
        ================================================= */}

       <section
    className="
        mb-8
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-[0_2px_16px_rgba(15,23,42,0.04)]
    "
>
    {/* FILTER HEADER */}

    <div
        className="
            flex
            items-center
            justify-between
            border-b
            border-slate-100
            px-5
            py-4
            sm:px-6
        "
    >
        <div className="flex items-center gap-2.5">

            <div
                className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#EEF4FF]
                    text-[#0D3B8E]
                "
            >
                <SlidersHorizontal size={17} />
            </div>

            <div>
                <h3 className="text-sm font-bold text-slate-900">
                    Find a Position
                </h3>

                <p className="hidden text-xs text-slate-400 sm:block">
                    Search jobs by title, location or department
                </p>
            </div>

        </div>

        {hasFilters && (
            <button
                type="button"
                onClick={handleClearFilters}
                className="
                    inline-flex
                    items-center
                    gap-1.5
                    text-xs
                    font-semibold
                    text-slate-500
                    transition
                    hover:text-red-500
                "
            >
                <X size={14} />
                Clear Filters
            </button>
        )}
    </div>


    {/* FILTER BODY */}

    <div
        className="
            grid
            grid-cols-1
            gap-3
            p-4
            sm:p-5
            md:grid-cols-2
            lg:grid-cols-5
        "
    >

        {/* SEARCH */}

        <div className="relative">

            <Search
                size={17}
                className="
                    absolute
                    left-3.5
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                "
            />

            <input
                type="text"
                value={filters.search}
                placeholder="Search job title..."
                onChange={(e) =>
                    handleFilterChange(
                        "search",
                        e.target.value
                    )
                }
                onKeyDown={handleKeyDown}
                className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-[#D7E2F2]
                    bg-[#FCFDFF]
                    pl-11
                    pr-4
                    text-sm
                    text-slate-700
                    outline-none
                    transition
                    placeholder:text-slate-400
                    hover:border-[#2563EB]/40
                    focus:border-[#2563EB]
                    focus:ring-4
                    focus:ring-[#2563EB]/10
                "
            />

        </div>


        {/* LOCATION */}

        <div className="relative">

            <MapPin
                size={16}
                className="
                    absolute
                    left-3.5
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                "
            />

            <input
                type="text"
                value={filters.location}
                placeholder="Location"
                onChange={(e) =>
                    handleFilterChange(
                        "location",
                        e.target.value
                    )
                }
                onKeyDown={handleKeyDown}
                className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-[#D7E2F2]
                    bg-[#FCFDFF]
                    pl-10
                    pr-3
                    text-sm
                    text-slate-700
                    outline-none
                    transition
                    placeholder:text-slate-400
                    hover:border-[#2563EB]/40
                    focus:border-[#2563EB]
                    focus:ring-4
                    focus:ring-[#2563EB]/10
                "
            />

        </div>


        {/* DEPARTMENT */}

        <div className="relative">

            <Building2
                size={16}
                className="
                    absolute
                    left-3.5
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                "
            />

            <input
                type="text"
                value={filters.department}
                placeholder="Department"
                onChange={(e) =>
                    handleFilterChange(
                        "department",
                        e.target.value
                    )
                }
                onKeyDown={handleKeyDown}
                className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-[#D7E2F2]
                    bg-[#FCFDFF]
                    pl-10
                    pr-3
                    text-sm
                    text-slate-700
                    outline-none
                    transition
                    placeholder:text-slate-400
                    hover:border-[#2563EB]/40
                    focus:border-[#2563EB]
                    focus:ring-4
                    focus:ring-[#2563EB]/10
                "
            />

        </div>


        {/* EXPERIENCE */}

        <div className="relative">

            <Clock3
                size={16}
                className="
                    absolute
                    left-3.5
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                "
            />

            <input
                type="text"
                value={filters.experience}
                placeholder="Experience"
                onChange={(e) =>
                    handleFilterChange(
                        "experience",
                        e.target.value
                    )
                }
                onKeyDown={handleKeyDown}
                className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-[#D7E2F2]
                    bg-[#FCFDFF]
                    pl-10
                    pr-3
                    text-sm
                    text-slate-700
                    outline-none
                    transition
                    placeholder:text-slate-400
                    hover:border-[#2563EB]/40
                    focus:border-[#2563EB]
                    focus:ring-4
                    focus:ring-[#2563EB]/10
                "
            />

        </div>


        {/* SEARCH BUTTON */}

        <button
            type="button"
            onClick={handleSearch}
            disabled={loading}
            className="
                flex
                h-12
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-[#0D3B8E]
                px-5
                text-sm
                font-bold
                text-white
                shadow-sm
                transition
                hover:bg-[#0A2F75]
                hover:shadow-md
                disabled:cursor-not-allowed
                disabled:opacity-60
            "
        >
            <Search size={16} />

            {loading
                ? "Searching..."
                : "Search Jobs"}
        </button>

    </div>

</section>


        {/* =================================================
            JOB RESULTS HEADER
        ================================================= */}

        <div
          className="
            mb-4
            flex
            items-center
            justify-between
          "
        >

          <div>

            <h3
              className="
                text-base
                font-bold
                text-slate-900
              "
            >
              Latest Job Openings
            </h3>


            {!loading && total > 0 && (

              <p
                className="
                  mt-0.5
                  text-xs
                  text-slate-400
                "
              >
                Showing available opportunities
              </p>

            )}

          </div>

        </div>


        {/* =================================================
            JOB LIST
        ================================================= */}

        <div
          className="
            space-y-4
          "
        >

          {loading ? (

            <JobSkeletonList />

          ) : jobs.length === 0 ? (

            <EmptyJobs
              onClear={hasFilters
                ? handleClearFilters
                : undefined}
            />

          ) : (

            jobs.map(
              (job) => (

                <JobCard
                  key={job._id}
                  job={job}
                />

              )
            )

          )}

        </div>


        {/* =================================================
            PAGINATION
        ================================================= */}

        {!loading &&
          jobs.length > 0 && (

            <div className="mt-8">

              <Pagination
                currentPage={page}
                totalPages={totalPages}
                totalRecords={total}
                perPage={10}
                label="Jobs"
                onPageChange={(nextPage) => {

                  setPage(nextPage);

                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });

                }}
              />

            </div>

          )}

      </main>

    </div>

  );

}


// =====================================================
// JOB CARD
// =====================================================

function JobCard({
  job,
}) {

  const experience =
    job.experience
      ? `${job.experience.min ?? 0} - ${
          job.experience.max ??
          job.experience.min ??
          0
        } Years`
      : "Fresher";


  const vacancy =
    job.vacancyCount ??
    job.vacancies ??
    null;


  const isOpen =
    job.status === "Open" ||
    job.status === "Active" ||
    !job.status;


  return (

    <article
      className="
        group
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-[0_2px_12px_rgba(15,23,42,0.03)]
        transition-all
        duration-300
        hover:-translate-y-0.5
        hover:border-[#0D3B8E]/20
        hover:shadow-[0_14px_30px_-14px_rgba(13,59,142,0.20)]
        sm:p-6
      "
    >

      <div
        className="
          flex
          flex-col
          gap-5
          lg:flex-row
          lg:items-center
          lg:justify-between
        "
      >

        {/* =================================================
            LEFT
        ================================================= */}

        <div
          className="
            min-w-0
            flex-1
          "
        >

          <div
            className="
              flex
              items-start
              gap-4
            "
          >

            {/* ICON */}

            <div
              className="
                hidden
                h-12
                w-12
                shrink-0
                items-center
                justify-center
                rounded-2xl
                bg-[#EEF4FF]
                text-[#0D3B8E]
                sm:flex
              "
            >

              <Briefcase
                size={21}
              />

            </div>


            <div
              className="
                min-w-0
              "
            >

              {/* TITLE + STATUS */}

              <div
                className="
                  flex
                  flex-wrap
                  items-center
                  gap-2.5
                "
              >

                <h3
                  className="
                    text-lg
                    font-bold
                    tracking-tight
                    text-slate-900
                    transition
                    group-hover:text-[#0D3B8E]
                    sm:text-xl
                  "
                >
                  {job.title}
                </h3>


                <span
                  className={`
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-full
                    px-2.5
                    py-1
                    text-[10px]
                    font-bold
                    ${
                      isOpen
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }
                  `}
                >

                  <span
                    className={`
                      h-1.5
                      w-1.5
                      rounded-full
                      ${
                        isOpen
                          ? "bg-emerald-500"
                          : "bg-slate-400"
                      }
                    `}
                  />

                  {isOpen
                    ? "Open"
                    : job.status || "Closed"}

                </span>

              </div>


              {/* META */}

              <div
                className="
                  mt-3
                  flex
                  flex-wrap
                  gap-x-5
                  gap-y-2.5
                "
              >

                <JobMeta
                  icon={Building2}
                  value={
                    job.department ||
                    "Department N/A"
                  }
                />


                <JobMeta
                  icon={MapPin}
                  value={
                    job.location ||
                    "Location N/A"
                  }
                />


                <JobMeta
                  icon={Clock3}
                  value={experience}
                />


                {vacancy !== null && (

                  <JobMeta
                    icon={Users}
                    value={`${vacancy} ${
                      Number(vacancy) === 1
                        ? "Position"
                        : "Positions"
                    }`}
                  />

                )}

              </div>


              {/* DESCRIPTION */}

              {job.description && (

                <p
                  className="
                    mt-4
                    line-clamp-2
                    max-w-3xl
                    text-sm
                    leading-6
                    text-slate-500
                  "
                >

                  {typeof job.description ===
                  "string"
                    ? job.description
                    : ""}

                </p>

              )}

            </div>

          </div>

        </div>


        {/* =================================================
            ACTIONS
        ================================================= */}

        <div
          className="
            flex
            shrink-0
            flex-col
            gap-2.5
            sm:flex-row
            lg:flex-col
            xl:flex-row
          "
        >

          <Link
            href={`/jobs/${job._id}`}
            className="
              inline-flex
              h-10
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-[#D7E2F2]
              bg-white
              px-5
              text-sm
              font-semibold
              text-slate-700
              transition
              hover:border-[#0D3B8E]/30
              hover:bg-[#F8FAFF]
              hover:text-[#0D3B8E]
            "
          >

            View Details

            <ArrowRight
              size={15}
              className="
                transition-transform
                group-hover:translate-x-0.5
              "
            />

          </Link>


          <Link
            href={
              isOpen
                ? `/candidate/login?redirect=/jobs/${job._id}`
                : "/jobs"
            }
            className={`
              inline-flex
              h-10
              items-center
              justify-center
              gap-2
              rounded-xl
              px-5
              text-sm
              font-semibold
              transition
              ${
                isOpen
                  ? "bg-[#0D3B8E] text-white shadow-sm hover:bg-[#0A2F75]"
                  : "bg-slate-100 text-slate-500"
              }
            `}
          >

            {isOpen
              ? "Apply Now"
              : "Closed"}

            {isOpen && (
              <ArrowRight
                size={15}
              />
            )}

          </Link>

        </div>

      </div>

    </article>

  );

}


// =====================================================
// JOB META
// =====================================================

function JobMeta({
  icon: Icon,
  value,
}) {

  return (

    <div
      className="
        flex
        items-center
        gap-1.5
        text-xs
        font-medium
        text-slate-500
      "
    >

      <Icon
        size={14}
        className="shrink-0 text-slate-400"
      />

      <span>
        {value}
      </span>

    </div>

  );

}


// =====================================================
// LOADING SKELETON
// =====================================================

function JobSkeletonList() {

  return (

    <div className="space-y-4">

      {[1, 2, 3].map(
        (item) => (

          <div
            key={item}
            className="
              animate-pulse
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-6
            "
          >

            <div
              className="
                flex
                flex-col
                gap-5
                lg:flex-row
                lg:items-center
                lg:justify-between
              "
            >

              <div className="flex-1">

                <div className="h-6 w-2/5 rounded-lg bg-slate-200" />

                <div className="mt-4 flex gap-3">

                  <div className="h-4 w-24 rounded bg-slate-100" />

                  <div className="h-4 w-28 rounded bg-slate-100" />

                  <div className="h-4 w-32 rounded bg-slate-100" />

                </div>

                <div className="mt-5 h-4 w-3/4 rounded bg-slate-100" />

              </div>


              <div className="flex gap-2">

                <div className="h-10 w-28 rounded-xl bg-slate-100" />

                <div className="h-10 w-28 rounded-xl bg-slate-200" />

              </div>

            </div>

          </div>

        )
      )}

    </div>

  );

}


// =====================================================
// EMPTY STATE
// =====================================================

function EmptyJobs({
  onClear,
}) {

  return (

    <div
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        px-6
        py-16
        text-center
        shadow-[0_2px_16px_rgba(15,23,42,0.03)]
      "
    >

      <div
        className="
          mx-auto
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl
          bg-[#EEF4FF]
          text-[#0D3B8E]
        "
      >

        <Briefcase
          size={25}
        />

      </div>


      <h3
        className="
          mt-5
          text-lg
          font-bold
          text-slate-900
        "
      >
        No Jobs Found
      </h3>


      <p
        className="
          mx-auto
          mt-2
          max-w-md
          text-sm
          leading-6
          text-slate-500
        "
      >
        We couldn't find any job openings matching
        your current search criteria.
      </p>


      {onClear && (

        <button
          type="button"
          onClick={onClear}
          className="
            mt-5
            inline-flex
            items-center
            gap-2
            rounded-xl
            bg-[#0D3B8E]
            px-5
            py-2.5
            text-sm
            font-semibold
            text-white
            transition
            hover:bg-[#0A2F75]
          "
        >

          <X size={15} />

          Clear Filters

        </button>

      )}

    </div>

  );

}