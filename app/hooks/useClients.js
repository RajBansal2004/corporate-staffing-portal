"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  getClients,
  deleteClient,
} from "../services/client.service";

export default function useClients() {

  const [clients, setClients] = useState([]);

  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);

  const [limit] = useState(10);

  const [total, setTotal] = useState(0);

  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("");

  const [city, setCity] = useState("");

  const fetchClients = async () => {

    try {

      setLoading(true);

      const res = await getClients(

        page,

        limit,

        {
          search,
          status,
          city,
        }

      );

      setClients(res.data || []);

      setTotal(res.total || 0);

      setTotalPages(res.totalPages || 1);

    } catch (error) {

      console.log(error);

      toast.error("Unable to fetch clients.");

    } finally {

      setLoading(false);

    }

  };

  const removeClient = async (id) => {

    try {

      const res = await deleteClient(id);

      toast.success(res.message);

      fetchClients();

    } catch (error) {

      toast.error(

        error?.response?.data?.message ||

        "Delete Failed"

      );

    }

  };

  useEffect(() => {

    fetchClients();

  }, [

    page,

    search,

    status,

    city,

  ]);

  return {

    loading,

    clients,

    page,

    limit,

    total,

    totalPages,

    search,

    status,

    city,

    setSearch,

    setStatus,

    setCity,

    setPage,

    fetchClients,

    removeClient,

  };

}