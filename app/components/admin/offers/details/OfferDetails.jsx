"use client";

import CandidateCard from "./CandidateCard";
import ClientCard from "./ClientCard";
import OfferCard from "./OfferCard";
import OfferLetterCard from "./OfferLetterCard";
import TimelineCard from "./TimelineCard";
import ActionCard from "./ActionCard";

export default function OfferDetails({

    offer,

    refresh,

    onUpload,

    onSend,

    onAccept,

    onReject,

    onExpire,

    onEdit,

    onDelete,
    onCreateJoining,

}) {

    return (

        <div className="grid gap-6 xl:grid-cols-12">

            {/* Left Section */}

            <div className="space-y-6 xl:col-span-8">

                <CandidateCard

                    offer={offer}

                />

                <ClientCard

                    offer={offer}

                />

                <OfferCard

                    offer={offer}

                />

                <OfferLetterCard

                    offer={offer}

                    onUpload={onUpload}

                />

            </div>

            {/* Right Section */}

            <div className="space-y-6 xl:col-span-4">

                <ActionCard

                    offer={offer}

                    refresh={refresh}

                    onUpload={onUpload}

                    onSend={onSend}

                    onAccept={onAccept}

                    onReject={onReject}

                    onExpire={onExpire}

                    onEdit={onEdit}

                    onDelete={onDelete}

                    onCreateJoining={onCreateJoining}

                />

                <TimelineCard

                    offer={offer}

                />

            </div>

        </div>

    );

}