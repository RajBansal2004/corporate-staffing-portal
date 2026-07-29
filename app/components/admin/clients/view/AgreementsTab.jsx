"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import EmptyState from "../../common/EmptyState";

import AgreementSearch from "../agreements/AgreementSearch";
import AgreementTable from "../agreements/AgreementTable";
import AgreementModal from "../agreements/AgreementModal";
import AgreementRenewModal from "../agreements/AgreementRenewModal";

import {
  createAgreement,
  renewAgreement,
} from "../../../../services/agreement.service";

export default function AgreementsTab({
  clientId,
  agreements = [],
  refresh = () => {},
}) {

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);

  const [renewOpen, setRenewOpen] = useState(false);

  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {

    return agreements.filter((item) => {

      const keyword = search.toLowerCase();

      const expired =
        item.expiryDate &&
        new Date(item.expiryDate) < new Date();

      const currentStatus = expired
        ? "Expired"
        : "Active";

      const matchSearch =
        item.agreementNumber
          ?.toLowerCase()
          .includes(keyword) ||

        item.billingCycle
          ?.toLowerCase()
          .includes(keyword) ||

        item.paymentTerms
          ?.toLowerCase()
          .includes(keyword);

      const matchStatus =
        !status ||
        currentStatus === status;

      return matchSearch && matchStatus;

    });

  }, [agreements, search, status]);

  const closeModal = () => {

    setOpen(false);

    setSelected(null);

  };

  async function handleCreate(data) {

    try {

      setLoading(true);

      await createAgreement(
        clientId,
        data
      );

      toast.success(
        "Agreement Created"
      );

      closeModal();

      refresh();

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
          "Unable to create agreement"
      );

    } finally {

      setLoading(false);

    }

  }

  async function handleRenew(data) {

    try {

      setLoading(true);

      await renewAgreement(
        selected._id,
        data
      );

      toast.success(
        "Agreement Renewed"
      );

      setRenewOpen(false);

      setSelected(null);

      refresh();

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
          "Unable to renew agreement"
      );

    } finally {

      setLoading(false);

    }

  }

  async function handleDelete(id) {

    try {

      if (
        !window.confirm(
          "Delete this agreement?"
        )
      )
        return;

      await deleteAgreement(id);

      toast.success(
        "Agreement Deleted"
      );

      refresh();

    } catch {

      toast.error(
        "Unable to delete agreement"
      );

    }

  }

  return (

    <>

      <div className="space-y-6">

        {/* Header */}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-slate-800">

              Client Agreements

            </h2>

            <p className="mt-1 text-sm text-slate-500">

              Manage client agreements,
              renewals and legal documents.

            </p>

          </div>

          <button

            onClick={() => {

              setSelected(null);

              setOpen(true);

            }}

            className="inline-flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-5 py-3 font-medium text-white hover:bg-[#1149ab]"

          >

            <Plus size={18} />

            New Agreement

          </button>

        </div>

        {/* Search */}

        <div className="flex flex-col gap-4 rounded-2xl border
            border-[#1D4ED8] bg-white p-3 lg:flex-row lg:items-center lg:justify-between">

          <AgreementSearch

            value={search}

            onChange={setSearch}

            status={status}

            onStatusChange={setStatus}

          />

          <div className="text-sm text-slate-500">

            Total Agreements :

            <span className="ml-2 font-semibold text-slate-800">

              {filtered.length}

            </span>

          </div>

        </div>

        {/* Table */}

        {

          filtered.length === 0

            ?

            <EmptyState

              title="No Agreements"

              description="No agreement found for this client."

            />

            :

            <AgreementTable

              agreements={filtered}

              onEdit={(agreement) => {

                setSelected(
                  agreement
                );

                setOpen(true);

              }}

              onRenew={(agreement) => {

                setSelected(
                  agreement
                );

                setRenewOpen(true);

              }}

              onDelete={handleDelete}

            />

        }

      </div>

      {/* Agreement Modal */}

      <AgreementModal

        open={open}

        loading={loading}

        defaultValues={selected}

        title={
          selected
            ? "Update Agreement"
            : "Create Agreement"
        }

        onClose={closeModal}

        onSubmit={handleCreate}

      />

      {/* Renew */}

      <AgreementRenewModal

        open={renewOpen}

        agreement={selected}

        loading={loading}

        onClose={() => {

          setRenewOpen(false);

          setSelected(null);

        }}

        onSubmit={handleRenew}

      />

    </>

  );

}