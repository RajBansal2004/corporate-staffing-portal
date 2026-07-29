"use client";

import CandidateCard from "./CandidateCard";
import ClientCard from "./ClientCard";
import JoiningCard from "./JoiningCard";
import DocumentsCard from "./DocumentsCard";
import TimelineCard from "./TimelineCard";
import ActionCard from "./ActionCard";

export default function JoiningDetails({

    joining,

    refresh,

    onApprove,

    onUpload,

}) {

    return (

        <div className="grid gap-6 xl:grid-cols-12">

            {/* Left */}

            <div className="space-y-6 xl:col-span-8">

                <CandidateCard

                    joining={joining}

                />

                <ClientCard

                    joining={joining}

                />

                <JoiningCard

                    joining={joining}

                />

                <DocumentsCard

                    joining={joining}

                />

            </div>

            {/* Right */}

            <div className="space-y-6 xl:col-span-4">

                <ActionCard

                    joining={joining}

                    refresh={refresh}

                    onApprove={onApprove}

                    onUpload={onUpload}

                />

                <TimelineCard

                    joining={joining}

                />

            </div>

        </div>

    );

}