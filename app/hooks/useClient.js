"use client";

import { useEffect, useState } from "react";

import { toast } from "sonner";

import {

  getClient,

} from "../services/client.service";

export default function useClient(id) {

  const [client, setClient] = useState(null);

  const [contacts, setContacts] = useState([]);

  const [agreements, setAgreements] = useState([]);

  const [loading, setLoading] = useState(true);

  const fetchClient = async () => {

    try {

      setLoading(true);

      const res = await getClient(id);

      setClient(res.data.client);

      setContacts(

        res.data.contacts || []

      );

      setAgreements(

        res.data.agreements || []

      );

    } catch (error) {

      console.log(error);

      toast.error(

        "Unable to fetch client."

      );

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    if (id) {

      fetchClient();

    }

  }, [id]);

  return {

    loading,

    client,

    contacts,

    agreements,

    fetchClient,

  };

}