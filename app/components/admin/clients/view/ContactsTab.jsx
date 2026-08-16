"use client";

import { useState } from "react";
import { toast } from "sonner";

import {
  User,
  Mail,
  Phone,
  Briefcase,
  Building2,
  MessageCircle,
  Star,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

import EmptyState from "../../common/EmptyState";
import ContactModal from "../contracts/ContactModal";
import ContactTable from "../contracts/ContactTable";
import ContactSearch from "../contracts/ContactSearch";
import {
  createContact,
  updateContact,
  deleteContact,
} from "../../../../services/clientContact.service";

export default function ContactsTab({
  clientId,
  contacts = [],
  refresh = () => { },
}) {

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const closeModal = () => {
    setOpen(false);
    setSelected(null);
  };

  async function handleCreate(data) {
    try {
      setLoading(true);

      await createContact(clientId, data);

      toast.success("Contact Added");

      closeModal();

      refresh();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        "Unable to create contact"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate(data) {
    try {
      setLoading(true);

      await updateContact(selected._id, data);

      toast.success("Contact Updated");

      closeModal();

      refresh();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        "Unable to update contact"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteContact(id);

      toast.success("Contact Deleted");

      refresh();
    } catch {
      toast.error("Unable to delete contact");
    }
  }
  const filteredContacts = contacts.filter((contact) => {
    const value = search.toLowerCase();

    return (
      contact.name?.toLowerCase().includes(value) ||
      contact.email?.toLowerCase().includes(value) ||
      contact.mobile?.toLowerCase().includes(value) ||
      contact.department?.toLowerCase().includes(value) ||
      contact.designation?.toLowerCase().includes(value)
    );
  });
  return (
    <>
      <div className="space-y-5">

        {/* Header */}

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-xl font-bold text-slate-800">
              Client Contacts
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage all contact persons of this client.
            </p>

          </div>

          <button
            onClick={() => {
              setSelected(null);
              setOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-5 py-3 font-medium text-white hover:bg-[#082F74]"
          >
            <Plus size={18} />
            Add Contact
          </button>

        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-[#2563EB] bg-white p-3 lg:flex-row lg:items-center lg:justify-between">

          <ContactSearch
            value={search}
            onChange={setSearch}
          />

          <div className="text-sm text-slate-500">
            Total Contacts :
            <span className="ml-2 font-semibold text-slate-800">
              {filteredContacts.length}
            </span>
          </div>

        </div>

        {/* Empty */}

        {contacts.length === 0 ? (

          <EmptyState
            title="No Contacts Found"
            description="No contact person has been added for this client."
          />

        ) : (

          <ContactTable
            contacts={filteredContacts}
            onEdit={(contact) => {
              setSelected(contact);
              setOpen(true);
            }}
            onDelete={handleDelete}
          />

        )}

      </div>

      {/* Modal */}

      <ContactModal
        open={open}
        onClose={closeModal}
        loading={loading}
        title={
          selected
            ? "Update Contact"
            : "Add Contact"
        }
        defaultValues={selected}
        onSubmit={
          selected
            ? handleUpdate
            : handleCreate
        }
      />
    </>
  );
}