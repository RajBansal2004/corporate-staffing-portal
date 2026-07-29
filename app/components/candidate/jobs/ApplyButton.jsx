"use client";

export default function ApplyButton({

    applied,

    loading,

    onApply

}) {

    return (

        <button

            disabled={loading || applied}

            onClick={onApply}

            className={`
            h-12
            rounded-xl
            px-8
            font-semibold
            transition

            ${
                applied

                    ?

                    "bg-green-600 text-white"

                    :

                    "bg-white text-[#0D3B8E] hover:bg-slate-100"

            }

            disabled:cursor-not-allowed
            disabled:opacity-80
            `}
        >

            {

                loading

                    ?

                    "Applying..."

                    :

                    applied

                        ?

                        "Applied ✓"

                        :

                        "Apply Now"

            }

        </button>

    );

}