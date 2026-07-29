"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import EmptyState from "../../common/EmptyState";

import DeploymentSearch from "../../deployments/DeploymentSearch";
import DeploymentTable from "../../deployments/DeploymentTable";
import DeploymentModal from "../../deployments/DeploymentModal";
import TransferModal from "../../deployments/TransferModal";
import RelieveModal from "../../deployments/RelieveModal";

import {
  createDeployment,
  getDeployments,
  deleteDeployment,
  transferDeployment,
  relieveDeployment,
  updateDeployment,
  completeDeployment,
} from "../../../../services/deployment.service";

export default function DeploymentsTab({
  clientId,
}) {

  const [deployments, setDeployments] = useState([]);

  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);

  const [transferOpen, setTransferOpen] = useState(false);

  const [relieveOpen, setRelieveOpen] = useState(false);

  const [selected, setSelected] = useState(null);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("");

  const loadDeployments = async () => {

    try {

      setLoading(true);

      const res = await getDeployments(1, 200, {
        client: clientId,
      });

      setDeployments(res.data || []);

    } catch {

      toast.error("Unable to load deployments");

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    if (clientId) {

      loadDeployments();

    }

  }, [clientId]);

  const filteredDeployments = useMemo(() => {

    const keyword = search.toLowerCase();

    return deployments.filter((item) => {

      const matchSearch =

        item.deploymentNo?.toLowerCase().includes(keyword) ||

        item.employee?.employeeId?.toLowerCase().includes(keyword) ||

        `${item.employee?.firstName || ""} ${item.employee?.lastName || ""}`
          .toLowerCase()
          .includes(keyword) ||

        item.site?.siteName?.toLowerCase().includes(keyword) ||

        item.department?.toLowerCase().includes(keyword) ||

        item.designation?.toLowerCase().includes(keyword);

      const matchStatus =
        !status || item.status === status;

      return matchSearch && matchStatus;

    });

  }, [deployments, search, status]);

  const closeModal = () => {

    setOpen(false);

    setTransferOpen(false);

    setRelieveOpen(false);

    setSelected(null);

  };

  async function handleCreate(formData) {

    try {

      setLoading(true);

      formData.set("client", clientId);

      await createDeployment(formData);

      toast.success("Deployment Created");

      closeModal();

      loadDeployments();

    } catch (err) {

      console.log(err.response?.data);

      toast.error(
        err.response?.data?.message ||
        "Unable to create deployment"
      );

    } finally {

      setLoading(false);

    }

  }
  async function handleUpdate(data) {

    try {

      setLoading(true);

      await updateDeployment(
        selected._id,
        data
      );

      toast.success("Deployment Updated");

      closeModal();

      loadDeployments();

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Unable to update deployment"
      );

    } finally {

      setLoading(false);

    }

  }

  async function handleDelete(id) {

    try {

      await deleteDeployment(id);

      toast.success("Deployment Deleted");

      loadDeployments();

    } catch {

      toast.error("Unable to delete deployment");

    }

  }

  async function handleTransfer(data) {

    try {

      setLoading(true);

      await transferDeployment(
        selected._id,
        data
      );

      toast.success("Employee Transferred");

      setTransferOpen(false);

      setSelected(null);

      loadDeployments();

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Transfer failed"
      );

    } finally {

      setLoading(false);

    }

  }

  async function handleRelieve(data) {

    try {

      setLoading(true);

      await relieveDeployment(
        selected._id,
        data
      );

      toast.success("Employee Relieved");

      setRelieveOpen(false);

      setSelected(null);

      loadDeployments();

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Unable to relieve employee"
      );

    } finally {

      setLoading(false);

    }

  }
  async function handleComplete(deployment) {
    try {

      setLoading(true);

      await completeDeployment(deployment._id);

      toast.success("Deployment Completed");

      loadDeployments();

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Unable to complete deployment"
      );

    } finally {

      setLoading(false);

    }
  }
  return (

    <>

      <div className="space-y-6">

        {/* Header */}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-slate-800">

              Employee Deployments

            </h2>

            <p className="mt-1 text-sm text-slate-500">

              Manage deployed employees, transfers and relieving history.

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

            Deploy Employee

          </button>

        </div>

        {/* Search */}

        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">

          <DeploymentSearch
            value={search}
            onChange={setSearch}
            status={status}
            onStatusChange={setStatus}
          />

          <div className="text-sm text-slate-500">

            Showing

            <span className="mx-2 font-semibold text-slate-800">

              {filteredDeployments.length}

            </span>

            of

            <span className="mx-2 font-semibold text-slate-800">

              {deployments.length}

            </span>

            Deployments

          </div>

        </div>

        {/* Table */}

        {filteredDeployments.length === 0 ? (

          <EmptyState

            title="No Deployments Found"

            description="No employee deployment found for this client."

          />

        ) : (

          <DeploymentTable
            deployments={filteredDeployments}
            onView={(deployment) => {
              setSelected(deployment);
            }}
            onEdit={(deployment) => {
              setSelected(deployment);
              setOpen(true);
            }}
            onTransfer={(deployment) => {
              setSelected(deployment);
              setTransferOpen(true);
            }}
            onRelieve={(deployment) => {
              setSelected(deployment);
              setRelieveOpen(true);
            }}
            onComplete={handleComplete}
            onDelete={handleDelete}
          />

        )}

      </div>

      <DeploymentModal

        open={open}

        loading={loading}

        defaultValues={selected}

        title={
          selected
            ? "Update Deployment"
            : "Deploy Employee"
        }

        onClose={closeModal}

        onSubmit={
          selected
            ? handleUpdate
            : handleCreate
        }

      />

      <TransferModal

        open={transferOpen}

        deployment={selected}

        loading={loading}

        onClose={() => {

          setTransferOpen(false);

          setSelected(null);

        }}

        onSubmit={handleTransfer}

      />

      <RelieveModal

        open={relieveOpen}

        deployment={selected}

        loading={loading}

        onClose={() => {

          setRelieveOpen(false);

          setSelected(null);

        }}

        onSubmit={handleRelieve}

      />

    </>

  );

}