"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import {
    Search,
    Filter,
    BriefcaseBusiness,
    CheckCircle2,
    Clock3,
    XCircle,
    FileText,
    RefreshCw,
    SlidersHorizontal,
    ArrowUpDown
} from "lucide-react";

import {
    getOffers
} from "../../services/offer.service";

import OfferHero from "../../components/candidate/offers/OfferHero";
import OfferCard from "../../components/candidate/offers/OfferCard";
import OfferSummary from "../../components/candidate/offers/OfferSummary";
import OfferSkeleton from "../../components/candidate/offers/OfferSkeleton";
import EmptyOffer from "../../components/candidate/offers/EmptyOffer";
import Pagination from "../../components/admin/common/Pagination";

export default function CandidateOffersPage() {

    const [loading, setLoading] = useState(true);

    const [offers, setOffers] = useState([]);

    const [page, setPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");
    const [sortBy, setSortBy] = useState("newest");

    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {

        loadOffers();

    }, [page, status]);

    async function loadOffers() {

        try {

            setLoading(true);

            const res = await getOffers(

                page,

                12,

                {

                    search,

                    status

                }

            );

            setOffers(res.data || []);

            setTotalPages(res.totalPages || 1);

        }

        finally {

            setLoading(false);

        }

    }

    async function handleRefresh() {

        try {

            setRefreshing(true);

            await loadOffers();

        }

        finally {

            setRefreshing(false);

        }

    }

    const filteredOffers = useMemo(() => {

        let data = [...offers];

        if (search.trim()) {

            const keyword = search.toLowerCase();

            data = data.filter((item) => {

                return (

                    item.offerNo?.toLowerCase().includes(keyword) ||

                    item.designation?.toLowerCase().includes(keyword) ||

                    item.client?.companyName
                        ?.toLowerCase()
                        .includes(keyword)

                );

            });

        }

        switch (sortBy) {

            case "salary-high":

                data.sort(
                    (a, b) =>

                        (b.offeredSalary || 0) - (a.offeredSalary || 0)
                );

                break;

            case "salary-low":

                data.sort(
                    (a, b) =>

                        (a.offeredSalary || 0) - (b.offeredSalary || 0)
                );

                break;

            case "oldest":

                data.sort(

                    (a, b) =>

                        new Date(a.createdAt) - new Date(b.createdAt)

                );

                break;

            default:

                data.sort(

                    (a, b) =>

                        new Date(b.createdAt) - new Date(a.createdAt)

                );

        }

        return data;

    }, [offers, search, sortBy]);

    const stats = useMemo(() => {

        return {

            total: offers.length,

            pending: offers.filter(

                i =>

                    i.status === "Draft" ||

                    i.status === "Sent"

            ).length,

            accepted: offers.filter(

                i =>

                    i.status === "Accepted"

            ).length,

            rejected: offers.filter(

                i =>

                    i.status === "Rejected"

            ).length

        };

    }, [offers]);

    return (
        <div className="space-y-8 sm:space-y-9">
            <OfferHero stats={stats} />

            {/* Search and Filters */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs">
                <div className="flex flex-col gap-3.5 xl:flex-row xl:items-center xl:justify-between">
                    <div className="relative w-full xl:max-w-lg">
                        <Search
                            size={17}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search company, designation or offer no..."
                            className="
                                h-11
                                w-full
                                rounded-xl
                                border
                                border-slate-300
                                pl-10
                                pr-3.5
                                text-xs
                                sm:text-sm
                                text-slate-800
                                placeholder-slate-400
                                outline-none
                                transition-all
                                focus:border-[#0D3B8E]
                                focus:ring-3
                                focus:ring-[#0D3B8E]/10
                            "
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                            <SlidersHorizontal
                                size={15}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <select
                                value={status}
                                onChange={(e) => {
                                    setStatus(e.target.value);
                                    setPage(1);
                                }}
                                className="
                                    h-11
                                    rounded-xl
                                    border
                                    border-slate-300
                                    bg-white
                                    pl-9
                                    pr-7
                                    text-xs
                                    sm:text-sm
                                    text-slate-700
                                    outline-none
                                    transition-all
                                    focus:border-[#0D3B8E]
                                    focus:ring-3
                                    focus:ring-[#0D3B8E]/10
                                "
                            >
                                <option value="">All Status</option>
                                <option value="Draft">Draft</option>
                                <option value="Sent">Sent</option>
                                <option value="Accepted">Accepted</option>
                                <option value="Rejected">Rejected</option>
                                <option value="Expired">Expired</option>
                            </select>
                        </div>

                        <div className="relative">
                            <ArrowUpDown
                                size={15}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="
                                    h-11
                                    rounded-xl
                                    border
                                    border-slate-300
                                    bg-white
                                    pl-9
                                    pr-7
                                    text-xs
                                    sm:text-sm
                                    text-slate-700
                                    outline-none
                                    transition-all
                                    focus:border-[#0D3B8E]
                                    focus:ring-3
                                    focus:ring-[#0D3B8E]/10
                                "
                            >
                                <option value="newest">Newest</option>
                                <option value="oldest">Oldest</option>
                                <option value="salary-high">Highest Salary</option>
                                <option value="salary-low">Lowest Salary</option>
                            </select>
                        </div>

                        <button
                            onClick={handleRefresh}
                            className="
                                inline-flex
                                h-11
                                items-center
                                gap-2
                                rounded-xl
                                bg-[#0D3B8E]
                                hover:bg-[#092B6B]
                                px-4.5
                                text-xs
                                sm:text-sm
                                font-semibold
                                text-white
                                shadow-2xs
                                transition-all
                                duration-150
                            "
                        >
                            <RefreshCw
                                size={16}
                                className={refreshing ? "animate-spin" : ""}
                            />
                            Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* Offer List */}
            <div className="space-y-6">
                {loading ? (
                    <OfferSkeleton />
                ) : filteredOffers.length === 0 ? (
                    <EmptyOffer />
                ) : (
                    <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 2xl:grid-cols-3">
                        {filteredOffers.map((offer) => (
                            <OfferCard
                                key={offer._id}
                                offer={offer}
                            />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <Pagination
                        currentPage={page}
                        totalPages={totalPages}
                        totalRecords={offers.length}
                        perPage={12}
                        onPageChange={setPage}
                        label="Offers"
                    />
                )}
            </div>
        </div>
    );
}