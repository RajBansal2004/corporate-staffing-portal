"use client";

import { useEffect, useState } from "react";

import { FormProvider, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { ArrowLeft, Save } from "lucide-react";

import { toast } from "sonner";

import axios from "axios";

import {
  createClientSchema,
} from "../../../schemas/client.schema";

import {
  createClient,
  getClient,
  updateClient,
} from "../../../services/client.service";

import CompanyInformation from "./sections/CompanyInformation";
import ContactInformation from "./sections/ContactInformation";
import AddressInformation from "./sections/AddressInformation";
import BillingInformation from "./sections/BillingInformation";
import LogoUpload from "./sections/LogoUpload";

export default function ClientForm({

  mode = "create",

  clientId = null,

}) {

  const router = useRouter();

  const methods = useForm({

    resolver: zodResolver(createClientSchema),

    mode: "onSubmit",

    defaultValues: {

      companyName: "",

      companyType: "Private Limited",

      industry: "",

      gstNumber: "",

      panNumber: "",

      website: "",

      email: "",

      phone: "",

      alternatePhone: "",

      address: "",

      city: "",

      state: "",

      country: "India",

      pincode: "",

      status: "Active",

    },

  });

  const [logo, setLogo] = useState(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    if (mode === "edit" && clientId) {

      loadClient();

    }

  }, [clientId]);

  async function loadClient() {

    try {

      setLoading(true);

      const res = await getClient(clientId);

      const client = res.data.client;

      methods.reset({

        companyName: client.companyName,

        companyType: client.companyType,

        industry: client.industry,

        gstNumber: client.gstNumber,

        panNumber: client.panNumber,

        website: client.website,

        email: client.email,

        phone: client.phone,

        alternatePhone: client.alternatePhone,

        address: client.address,

        city: client.city,

        state: client.state,

        country: client.country,

        pincode: client.pincode,

        status: client.status,

      });

    }

    catch (err) {

      toast.error("Unable to load client");

    }

    finally {

      setLoading(false);

    }

  }

  async function onSubmit(data) {

    try {

      setLoading(true);

      const formData = new FormData();

      Object.entries(data).forEach(

        ([key, value]) => {

          if (

            value !== "" &&

            value !== null &&

            value !== undefined

          ) {

            formData.append(

              key,

              value

            );

          }

        }

      );

      if (logo instanceof File) {

        formData.append(

          "companyLogo",

          logo

        );

      }

      let res;

      if (mode === "create") {

        res = await createClient(formData);

      }

      else {

        res = await updateClient(

          clientId,

          formData

        );

      }

      toast.success(res.message);

      router.push("/admin/clients");

    }

    catch (err) {

      if (axios.isAxiosError(err)) {

        toast.error(

          err.response?.data?.message ||

          err.message

        );

      }

      else {

        toast.error(

          "Something went wrong"

        );

      }

    }

    finally {

      setLoading(false);

    }

  }

  return (

    <FormProvider {...methods}>

      <form

        onSubmit={methods.handleSubmit(

          onSubmit

        )}

      >

        <CompanyInformation />

        <ContactInformation />

        <AddressInformation />

        <BillingInformation />

        <LogoUpload

          logo={logo}

          setLogo={setLogo}

        />

        <div className="sticky bottom-0 mt-8 rounded-2xl border bg-white p-6 shadow-xl">

          <div className="flex items-center justify-between">

            <Link href="/admin/clients">

              <button

                type="button"

                className="flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-slate-50"

              >

                <ArrowLeft size={18} />

                Back

              </button>

            </Link>

            <button

              type="submit"

              disabled={loading}

              className="flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-8 py-3 font-semibold text-white hover:bg-[#1149ab]"

            >

              <Save size={18} />

              {

                loading

                  ? mode === "create"

                    ? "Saving..."

                    : "Updating..."

                  : mode === "create"

                    ? "Save Client"

                    : "Update Client"

              }

            </button>

          </div>

        </div>

      </form>

    </FormProvider>

  );

}