"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import BranchForm from "../../../components/admin/branches/BranchForm";

import { createBranch } from "../../../services/branch.service";

export default function CreateBranchPage() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data) => {

    try {

      setLoading(true);

      await createBranch(data);

      toast.success("Branch Created Successfully");

      router.push("/admin/branches");

      router.refresh();

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Unable to create branch."
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="space-y-6">

      <PageHeader
        title="Create Branch"
        description="Add a new company branch."
        breadcrumb={[
          {
            label: "Dashboard",
            href: "/admin/dashboard",
          },
          {
            label: "Branches",
            href: "/admin/branches",
          },
          {
            label: "Create",
          },
        ]}
      />

      <button
        onClick={() => router.back()}
        className="
        inline-flex
        items-center
        gap-2
        rounded-lg
        border
        border-slate-200
        bg-white
        px-4
        py-2
        hover:bg-slate-50
        "
      >
        <ArrowLeft size={18} />

        Back
      </button>

      <BranchForm
        loading={loading}
        onSubmit={handleSubmit}
      />

    </div>

  );

}