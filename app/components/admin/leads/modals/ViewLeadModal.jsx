"use client";

import Modal from "../../../../components/admin/common/Modal";

export default function ViewLeadModal({
    open,
    onClose,
    lead,
}) {

    if (!lead) return null;

    const Item = ({ label, value }) => (
        <div>
            <p className="text-xs text-slate-500">
                {label}
            </p>

            <p className="mt-1 font-medium">
                {value || "-"}
            </p>
        </div>
    );

    return (
        <Modal
            open={open}
            onClose={onClose}
            title="Lead Details"
            size="max-w-5xl"
        >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                <Item
                    label="Lead No"
                    value={lead.leadNo}
                />

                <Item
                    label="Company"
                    value={lead.companyName}
                />

                <Item
                    label="Contact Person"
                    value={lead.contactPerson}
                />

                <Item
                    label="Phone"
                    value={lead.phone}
                />

                <Item
                    label="Email"
                    value={lead.email}
                />

                <Item
                    label="Service"
                    value={lead.service}
                />

                <Item
                    label="Status"
                    value={lead.status}
                />

                <Item
                    label="Priority"
                    value={lead.priority}
                />

                <Item
                    label="Industry"
                    value={lead.industry}
                />

                <Item
                    label="Website"
                    value={lead.website}
                />

                <Item
                    label="City"
                    value={lead.city}
                />

                <Item
                    label="State"
                    value={lead.state}
                />

                <Item
                    label="Budget"
                    value={lead.budget}
                />

                <Item
                    label="Expected Revenue"
                    value={lead.expectedRevenue}
                />

                <Item
                    label="Probability"
                    value={lead.probability + "%"}
                />

            </div>

            <div className="mt-8">

                <h3 className="mb-3 text-lg font-semibold">
                    Description
                </h3>

                <div className="rounded-xl bg-slate-50 p-4">
                    {lead.description || "-"}
                </div>

            </div>

            <div className="mt-6">

                <h3 className="mb-3 text-lg font-semibold">
                    Customer Requirement
                </h3>

                <div className="rounded-xl bg-slate-50 p-4">
                    {lead.customerRequirement || "-"}
                </div>

            </div>

        </Modal>
    );
}