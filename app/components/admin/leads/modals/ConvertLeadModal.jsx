"use client";

import { useState } from "react";
import { Repeat, CheckCircle } from "lucide-react";

import Modal from "../../../../components/admin/common/Modal";

import * as leadService from "../../../../services/lead.service";


export default function ConvertLeadModal({
    open,
    onClose,
    lead,
    onSuccess,
}) {

    const [loading, setLoading] = useState(false);


    if (!lead) return null;


    const convert = async () => {

        try {

            setLoading(true);


            await leadService.convertLead(
                lead._id
            );


            onSuccess?.();


            onClose();


        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Lead conversion failed"
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <Modal

            open={open}

            onClose={onClose}

            title="Convert Lead"

            size="max-w-lg"

        >

            <div className="flex flex-col items-center">


                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">

                    <Repeat
                        size={38}
                        className="text-emerald-600"
                    />

                </div>


                <h3 className="mt-6 text-xl font-bold text-slate-800">

                    Convert this Lead?

                </h3>


                <p className="mt-3 text-center text-slate-500">

                    You are converting

                    <br />

                    <span className="font-semibold text-slate-800">

                        {lead.companyName}

                    </span>

                    <br />

                    into a client.

                </p>



                <div className="mt-5 w-full rounded-xl bg-slate-50 p-4">


                    <div className="flex justify-between">

                        <span className="text-sm text-slate-500">
                            Contact
                        </span>


                        <span className="font-medium">
                            {lead.contactPerson}
                        </span>

                    </div>



                    <div className="mt-3 flex justify-between">

                        <span className="text-sm text-slate-500">
                            Service
                        </span>


                        <span className="font-medium">
                            {lead.service}
                        </span>

                    </div>



                    <div className="mt-3 flex justify-between">

                        <span className="text-sm text-slate-500">
                            Status
                        </span>


                        <span className="font-medium">
                            {lead.status}
                        </span>

                    </div>


                </div>



                <div className="mt-8 flex gap-3">


                    <button

                        onClick={onClose}

                        className="rounded-xl border px-6 py-3"

                    >

                        Cancel

                    </button>



                    <button

                        disabled={loading}

                        onClick={convert}

                        className="
                        flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-emerald-600
                        px-6
                        py-3
                        text-white
                        hover:bg-emerald-700
                        "

                    >

                        <CheckCircle size={18}/>


                        {
                            loading
                            ? "Converting..."
                            : "Convert"
                        }


                    </button>


                </div>


            </div>


        </Modal>

    );

}