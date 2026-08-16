"use client";

import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import { Save, ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  employeeSchema,
  EmployeeFormValues,
} from "../../../schemas/employeeSchema";

import PersonalInformation from "./sections/PersonalInformation";
import ContactInformation from "./sections/ContactInformation";
import EmploymentInformation from "./sections/EmploymentInformation";
import SalaryInformation from "./sections/SalaryInformation";
import DocumentsUpload from "./sections/DocumentsUpload";
import AccountInformation from "./sections/AccountInformation";

import { getEmployee, createEmployee, updateEmployee } from "../../../services/employee.service";

interface EmployeeFiles {
  employeeProfile: File | null;
  resume: File | null;
  certificate: File | null;
  experience: File | null;
  offerLetter: File | null;
  other: File | null;
}
interface EmployeeFormProps {
  mode?: "create" | "edit";
  employeeId?: string | null;
}

export default function EmployeeForm({
  mode = "create",
  employeeId = null,
}: EmployeeFormProps) {
  const router = useRouter();

  const methods = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    mode: "onSubmit",

    defaultValues: {
      employeeCode: "",
      firstName: "",
      lastName: "",
      gender: "",
      dob: "",
      bloodGroup: "",
      maritalStatus: "",
      mobile: "",
      alternateMobile: "",
      email: "",
      emergencyContact: "",
      currentAddress: "",
      permanentAddress: "",
      city: "",
      state: "",
      pinCode: "",
      employeeType: "",
      branch: "",
      department: "",
      designation: "",
      reportingManager: "",
      joiningDate: "",
      probation: "",
      shift: "",
      workLocation: "",
      status: "Active",
      basicSalary: 0,
      grossSalary: 0,
      paymentMode: "",
      pfNumber: "",
      esicNumber: "",
      uanNumber: "",
      bankName: "",
      accountHolder: "",
      accountNumber: "",
      ifsc: "",
      bankBranch: "",
      salaryCycle: "Monthly",
      username: "",
      loginEmail: "",
      role: "Employee",
      password: "",
      confirmPassword: "",
    },
  });

  const [files, setFiles] = useState<EmployeeFiles>({
    employeeProfile: null,
    resume: null,
    certificate: null,
    experience: null,
    offerLetter: null,
    other: null,
  });

  const [loading, setLoading] = useState(false);
  useEffect(() => {

    if (mode === "edit" && employeeId) {

      loadEmployee();

    }

  }, [mode, employeeId]);
  const loadEmployee = async () => {

    try {

      setLoading(true);

      const res = await getEmployee(employeeId);

      const employee = res.data;

      methods.reset({

        employeeCode: employee.employeeCode,

        firstName: employee.user?.name?.split(" ")[0] || "",

        lastName: employee.user?.name?.split(" ").slice(1).join(" ") || "",

        email: employee.user?.email || "",

        mobile: employee.mobile || "",

        gender: employee.gender || "",

        dob: employee.dob?.substring(0, 10) || "",

        bloodGroup: employee.bloodGroup || "",

        employeeType: employee.employeeType || "",

        department: employee.department || "",

        designation: employee.designation || "",

        branch: employee.branch || "",

        joiningDate: employee.joiningDate?.substring(0, 10) || "",

        reportingManager: employee.reportingManager || "",

        shift: employee.shift || "",

        workLocation: employee.workLocation || "",

        basicSalary: employee.basicSalary || 0,

        grossSalary: employee.grossSalary || 0,

        pfNumber: employee.pfNumber || "",

        esicNumber: employee.esicNumber || "",

        uanNumber: employee.uanNumber || "",

        bankName: employee.bankName || "",

        accountHolder: employee.accountHolder || "",

        accountNumber: employee.accountNumber || "",

        ifsc: employee.ifsc || "",

        bankBranch: employee.bankBranch || "",

        salaryCycle: employee.salaryCycle || "",

        status: employee.status || "Active"

      });

    }

    finally {

      setLoading(false);

    }

  }

  const onSubmit = async (data: EmployeeFormValues) => {
    try {
      setLoading(true);

      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {

        if (
          value !== undefined &&
          value !== null &&
          value !== ""
        ) {

          formData.append(key, String(value));

        }

      });

      Object.entries(files).forEach(([key, value]) => {
        if (value instanceof File) {
          formData.append(key, value);
        }
      });

      console.log("===== FormData =====");

      for (const pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }

      let res;

      if (mode === "create") {

        res = await createEmployee(formData);

      } else {

        res = await updateEmployee(
          employeeId,
          formData
        );

      }

      if (res.success) {
        toast.success(res.message);

        methods.reset();

        setFiles({
          employeeProfile: null,
          resume: null,
          certificate: null,
          experience: null,
          offerLetter: null,
          other: null,
        });

        router.push("/admin/employees");
      }
    } catch (error) {
      console.log(error);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || error.message
        );
      } else {
        toast.error("Internal Server Error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(
          onSubmit)}
      >
        <PersonalInformation
          files={files}
          setFiles={setFiles}
        />

        <ContactInformation />

        <EmploymentInformation />

        <SalaryInformation />

        <AccountInformation />

        <DocumentsUpload
          files={files}
          setFiles={setFiles}
        />

       <div
  className="
    sticky
    bottom-0
    z-20

    mt-8

    rounded-2xl
    border
    border-slate-200

    bg-white/95
    backdrop-blur-md

    shadow-xl
    shadow-slate-200/60

    px-6
    py-4
  "
>
  <div className="flex flex-col md:flex-row items-center justify-between gap-4">

    {/* Left */}

    <div>

      <h3 className="text-base font-semibold text-slate-800">
        {mode === "create"
          ? "Create Employee"
          : "Update Employee"}
      </h3>

      <p className="text-sm text-slate-500">
        {mode === "create"
          ? "Fill employee information and save."
          : "Modify employee details and update."}
      </p>

    </div>

    {/* Right */}

    <div className="flex items-center gap-3">

      <Link href="/admin/employees">

        <button
          type="button"
          className="
            flex
            items-center
            gap-2

            h-11
            px-5

            rounded-xl

            border
            border-slate-300

            bg-white

            text-slate-700
            font-medium

            hover:bg-slate-100

            transition-all
          "
        >
          <ArrowLeft size={18} />
          Back
        </button>

      </Link>

      <button
        type="submit"
        disabled={loading}
        className="
          flex
          items-center
          justify-center
          gap-2

          min-w-[180px]
          h-11

          rounded-xl

          bg-[#0D3B8E]

          px-6

          text-white
          font-semibold

          shadow-lg
          shadow-blue-200

          hover:bg-[#082F74]

          disabled:opacity-60
          disabled:cursor-not-allowed

          transition-all
        "
      >
        {loading ? (
          <>
            <Loader2
              size={18}
              className="animate-spin"
            />

            {mode === "create"
              ? "Saving..."
              : "Updating..."}
          </>
        ) : (
          <>
            <Save size={18} />

            {mode === "create"
              ? "Save Employee"
              : "Update Employee"}
          </>
        )}
      </button>

    </div>

  </div>
</div>
      </form>
    </FormProvider>
  );
}