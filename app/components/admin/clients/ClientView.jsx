"use client";

import { useState } from "react";

import ClientHeader from "./view/ClientHeader";
import ClientTabs from "./view/ClientTabs";

import OverviewTab from "./view/OverviewTab";
import ContactsTab from "./view/ContactsTab";
import SitesTab from "./view/SitesTab";
import AgreementsTab from "./view/AgreementsTab";
import DeploymentsTab from "./view/DeploymentsTab";
import TimelineTab from "./view/TimelineTab";

export default function ClientView({

    client,

    contacts,

    agreements,

    refresh,

}) {

    const [activeTab, setActiveTab] = useState("overview");

    return (

        <div className="space-y-6">

            <ClientHeader client={client} />

            <ClientTabs

                activeTab={activeTab}

                setActiveTab={setActiveTab}

            />

            <div className="rounded-2xl bg-white">

                {activeTab === "overview" && (

                    <OverviewTab client={client} />

                )}

                {activeTab === "contacts" && (

                    <ContactsTab

                        clientId={client._id}

                        contacts={contacts}

                        refresh={refresh}

                    />

                )}

                {activeTab === "sites" && (

                    <SitesTab
                        clientId={client._id}
                        refresh={refresh}

                    />

                )}

                {activeTab === "agreements" && (

                    <AgreementsTab

                        clientId={client._id}

                        agreements={agreements}

                        refresh={refresh}

                    />

                )}

                {activeTab === "deployments" && (

                    <DeploymentsTab clientId={client._id} />

                )}

                {activeTab === "timeline" && (

                    <TimelineTab clientId={client._id} />

                )}

            </div>

        </div>

    );

}