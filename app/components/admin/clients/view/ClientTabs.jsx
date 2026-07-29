"use client";

export default function ClientTabs({

  activeTab,

  setActiveTab,

}) {

  const tabs = [

    {
      key: "overview",
      label: "Overview",
    },

    {
      key: "contacts",
      label: "Contacts",
    },

    {
      key: "sites",
      label: "Sites",
    },

    {
      key: "agreements",
      label: "Agreements",
    },

    {
      key: "deployments",
      label: "Deployments",
    },

    {
      key: "timeline",
      label: "Timeline",
    },

  ];

  return (

    <div className="rounded-2xl border border-slate-300 bg-white p-2 shadow-md">

      <div className="flex flex-wrap gap-2">

        {

          tabs.map((tab) => (

            <button

              key={tab.key}

              onClick={() =>

                setActiveTab(tab.key)

              }

              className={`
              rounded-xl
              px-6
              py-3
              text-sm
              font-semibold
              transition-all

              ${
                activeTab === tab.key

                  ? `
                  bg-[#0D3B8E]
                  text-white
                  shadow-lg
                  `
                  : `
                  text-slate-600
                  hover:bg-slate-100
                  `
              }
              `}

            >

              {tab.label}

            </button>

          ))

        }

      </div>

    </div>

  );

}