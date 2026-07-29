"use client";

import { useEffect, useState } from "react";
import { X, Wallet } from "lucide-react";

export default function PayrollPaymentModal({
    open,
    onClose,
    onSubmit,
    loading = false,
}) {
    const getToday = () => new Date().toISOString().split("T")[0];

    const initialForm = {
        paymentMode: "Bank Transfer",
        paymentDate: getToday(),
        remarks: "",
    };

    const [form, setForm] = useState(initialForm);

    useEffect(() => {
        if (open) {
            setForm({
                paymentMode: "Bank Transfer",
                paymentDate: getToday(),
                remarks: "",
            });
        }
    }, [open]);

    if (!open) return null;

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            paymentMode: form.paymentMode,
            paymentDate: form.paymentDate,
            remarks: form.remarks,
        });
    };

    return (
        <div
            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                bg-slate-900/20
                backdrop-blur-sm
                p-4
            "
        >
            <div
                className="
                    w-full
                    max-w-lg
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    shadow-2xl
                "
            >
                {/* Header */}

                <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                            Mark Salary Paid
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Confirm salary payment details before updating the
                            payroll status.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="
                            rounded-xl
                            p-2
                            text-slate-500
                            transition
                            hover:bg-slate-100
                        "
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}

                <form onSubmit={handleSubmit} className="space-y-5 p-6">
                    {/* Payment Mode */}

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Payment Mode
                        </label>

                        <select
                            name="paymentMode"
                            value={form.paymentMode}
                            onChange={handleChange}
                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-300
                                bg-white
                                px-4
                                py-3
                                outline-none
                                transition
                                focus:border-blue-500
                                focus:ring-4
                                focus:ring-blue-100
                            "
                        >
                            <option>Bank Transfer</option>
                            <option>Cash</option>
                            <option>Cheque</option>
                            <option>UPI</option>
                            <option>Other</option>
                        </select>
                    </div>

                    {/* Payment Date */}

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Payment Date
                        </label>

                        <input
                            type="date"
                            name="paymentDate"
                            value={form.paymentDate}
                            onChange={handleChange}
                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-300
                                px-4
                                py-3
                                outline-none
                                transition
                                focus:border-blue-500
                                focus:ring-4
                                focus:ring-blue-100
                            "
                        />
                    </div>

                    {/* Remarks */}

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Remarks
                        </label>

                        <textarea
                            rows={4}
                            name="remarks"
                            value={form.remarks}
                            onChange={handleChange}
                            placeholder="Optional remarks..."
                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-300
                                px-4
                                py-3
                                outline-none
                                transition
                                focus:border-blue-500
                                focus:ring-4
                                focus:ring-blue-100
                            "
                        />
                    </div>

                    {/* Footer */}

                    <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="
                                rounded-xl
                                border
                                border-slate-300
                                px-5
                                py-3
                                font-medium
                                text-slate-700
                                transition
                                hover:bg-slate-100
                            "
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-xl
                                bg-emerald-600
                                px-5
                                py-3
                                font-semibold
                                text-white
                                transition
                                hover:bg-emerald-700
                                disabled:cursor-not-allowed
                                disabled:opacity-60
                            "
                        >
                            <Wallet size={18} />

                            {loading ? "Processing..." : "Mark Paid"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}