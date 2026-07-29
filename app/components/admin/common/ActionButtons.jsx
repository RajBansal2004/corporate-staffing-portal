"use client";

import Link from "next/link";
import Swal from "sweetalert2";

import {
  Eye,
  Pencil,
  Trash2,
  Download,
  Check,
  X,
} from "lucide-react";

export default function ActionButtons({
  entity = "Record",
  viewLink = "#",
  editLink = "#",

  showView = true,
  showEdit = true,
  showDelete = true,
  showDownload = false,
  showApprove = false,
  showReject = false,
  onView,  
  onEdit,
  onDelete,
  onDownload,
  onApprove,
  onReject,
}) {

  const handleDelete = async () => {

    const result = await Swal.fire({

      title: `Delete ${entity}?`,

      text: `This action cannot be undone.`,
      icon: "warning",

      showCancelButton: true,

      confirmButtonColor: "#dc2626",

      cancelButtonColor: "#64748b",

      confirmButtonText: "Yes, Delete",

      cancelButtonText: "Cancel",

      reverseButtons: true,

      focusCancel: true,

    });

    if (!result.isConfirmed) return;

    try {

      Swal.fire({

        title: "Deleting...",

        allowOutsideClick: false,

        allowEscapeKey: false,

        didOpen: () => {

          Swal.showLoading();

        },

      });

      await onDelete();

      Swal.fire({

        icon: "success",

        title: "Deleted!",

        text: `${entity} deleted successfully.`,

        timer: 1500,

        showConfirmButton: false,

      });

    } catch (err) {

      Swal.fire({

        icon: "error",

        title: "Oops...",

        text: `Unable to delete ${entity.toLowerCase()}.`,

      });

    }

  };

  return (

    <div className="flex items-center justify-center gap-2">

      {showView && (

    onView ? (

        <button

            type="button"

            onClick={onView}

            className="
            h-9
            w-9
            rounded-xl
            bg-slate-100
            hover:bg-slate-200
            flex
            items-center
            justify-center
            transition
            "

        >

            <Eye size={17} />

        </button>

    ) : (

        <Link

            href={viewLink || "#"}

            className="
            h-9
            w-9
            rounded-xl
            bg-slate-100
            hover:bg-slate-200
            flex
            items-center
            justify-center
            transition
            "

        >

            <Eye size={17} />

        </Link>

    )

)}

      {showEdit && (

        onEdit ? (

          <button

            type="button"

            onClick={onEdit}

            className="
            h-9
            w-9

            rounded-xl

            bg-blue-50

            hover:bg-blue-100

            flex
            items-center
            justify-center

            transition
            "

          >

            <Pencil

              size={17}

              className="text-blue-700"

            />

          </button>

        ) : (

          <Link

            href={editLink || "#"}

            className="
            h-9
            w-9

            rounded-xl

            bg-blue-50

            hover:bg-blue-100

            flex
            items-center
            justify-center

            transition
            "

          >

            <Pencil

              size={17}

              className="text-blue-700"

            />

          </Link>

        )

      )}

      {showDelete && (

        <button
          type="button"
          onClick={handleDelete}
          className="
          h-9
          w-9
          rounded-xl
          bg-red-50
          hover:bg-red-100
          flex
          items-center
          justify-center
          transition
          "
        >
          <Trash2
            size={17}
            className="text-red-600"
          />
        </button>

      )}

      {showDownload && (

        <button
          type="button"
          onClick={onDownload}
          className="
          h-9
          w-9
          rounded-xl
          bg-green-50
          hover:bg-green-100
          flex
          items-center
          justify-center
          "
        >
          <Download
            size={17}
            className="text-green-700"
          />
        </button>

      )}

      {showApprove && (

        <button
          type="button"
          onClick={onApprove}
          className="
          h-9
          w-9
          rounded-xl
          bg-green-50
          hover:bg-green-100
          flex
          items-center
          justify-center
          "
        >
          <Check
            size={17}
            className="text-green-700"
          />
        </button>

      )}

      {showReject && (

        <button
          type="button"
          onClick={onReject}
          className="
          h-9
          w-9
          rounded-xl
          bg-red-50
          hover:bg-red-100
          flex
          items-center
          justify-center
          "
        >
          <X
            size={17}
            className="text-red-600"
          />
        </button>

      )}

    </div>

  );

}