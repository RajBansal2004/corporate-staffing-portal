"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

import Modal from "../../../../components/admin/common/Modal";
import * as leadService from "../../../../services/lead.service";

export default function DeleteLeadModal({
    open,
    onClose,
    lead,
    onSuccess,
}) {

    const [loading, setLoading] = useState(false);

    if (!lead) return null;

    const deleteLead = async () => {

        try {

            setLoading(true);

            await leadService.deleteLead(lead._id);

            onSuccess?.();

            onClose();

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Unable to delete lead."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <Modal
            open={open}
            onClose={onClose}
            title="Delete Lead"
            size="max-w-lg"
        >

            <div className="flex flex-col items-center">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100">

                    <Trash2
                        size={38}
                        className="text-red-600"
                    />

                </div>

                <h3 className="mt-6 text-xl font-bold">

                    Delete this Lead?

                </h3>

                <p className="mt-3 text-center text-slate-500">

                    <strong>{lead.companyName}</strong>

                    <br />

                    This action will move the lead to recycle bin.

                </p>

                <div className="mt-8 flex gap-3">

                    <button
                        onClick={onClose}
                        className="rounded-xl border px-6 py-3"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={deleteLead}
                        disabled={loading}
                        className="rounded-xl bg-red-600 px-6 py-3 text-white hover:bg-red-700"
                    >

                        {loading
                            ? "Deleting..."
                            : "Delete"}

                    </button>

                </div>

            </div>

        </Modal>

    );

}