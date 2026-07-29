"use client";

import { X } from "lucide-react";

export default function CompleteDeploymentModal({
    open,
    deployment,
    loading,
    onClose,
    onSubmit,
}) {

    if (!open) return null;

    return (
        <>
            <div
                className="fixed inset-0 bg-black/40 z-40"
                onClick={onClose}
            />

            <div className="fixed inset-0 flex items-center justify-center z-50">

                <div className="bg-white rounded-2xl w-full max-w-lg">

                    <div className="flex items-center justify-between p-5 border-b">

                        <h2 className="text-xl font-semibold">
                            Complete Deployment
                        </h2>

                        <button onClick={onClose}>
                            <X />
                        </button>

                    </div>

                    <div className="p-6">

                        <p className="text-gray-600">

                            Are you sure you want to complete this deployment?

                        </p>

                        <div className="mt-5 rounded-lg bg-gray-100 p-4">

                            <div>

                                <strong>Employee:</strong>{" "}

                                {deployment?.employee?.name}

                            </div>

                            <div>

                                <strong>Site:</strong>{" "}

                                {deployment?.site?.siteName}

                            </div>

                        </div>

                    </div>

                    <div className="flex justify-end gap-3 border-t p-5">

                        <button
                            onClick={onClose}
                            className="border rounded-lg px-4 py-2"
                        >
                            Cancel
                        </button>

                        <button
                            disabled={loading}
                            onClick={onSubmit}
                            className="bg-green-600 text-white rounded-lg px-5 py-2"
                        >
                            Complete
                        </button>

                    </div>

                </div>

            </div>

        </>
    );

}