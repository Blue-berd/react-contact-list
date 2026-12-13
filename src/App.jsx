import { useEffect, useMemo, useState } from "react";
import AppHeader from "./components/AppHeader";
import ContactFormModal from "./components/ContactFormModal";
import ContactGrid from "./components/ContactGrid";
import ContactToolbar from "./components/ContactToolbar";
import SearchField from "./components/SearchField";
import StatusAlert from "./components/StatusAlert";
import { contactsApi } from "./services/contactsApi";
import "./styles.css";

const blankContact = { name: "", email: "", phone: "", company: "" };

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(blankContact);
  const [busy, setBusy] = useState(true);
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    contactsApi
      .list()
      .then(setContacts)
      .catch((error) =>
        setAlert({
          type: "error",
          text: `${error.message}. Check your network connection.`,
        }),
      )
      .finally(() => setBusy(false));
  }, []);

  useEffect(() => {
    if (!alert) return undefined;

    const timer = setTimeout(() => setAlert(null), 3500);
    return () => clearTimeout(timer);
  }, [alert]);

  const visibleContacts = useMemo(
    () =>
      contacts.filter((person) =>
        `${person.name} ${person.email} ${person.company?.name}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [contacts, query],
  );

  const openCreate = () => {
    setForm(blankContact);
    setModal({ mode: "create" });
  };

  const openEdit = (person) => {
    setForm({
      name: person.name,
      email: person.email,
      phone: person.phone,
      company: person.company?.name || "",
    });
    setModal({
      mode: "edit",
      id: person.id,
      localOnly: person.localOnly || false,
    });
  };

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const saveContact = async (event) => {
    event.preventDefault();
    setSaving(true);
    const payload = { ...form, company: { name: form.company } };

    try {
      if (modal.mode === "create") {
        const created = await contactsApi.create(payload);
        setContacts((current) => [
          { ...created, ...payload, localOnly: true },
          ...current,
        ]);
        setAlert({ type: "success", text: "Contact added successfully." });
      } else {
        let updated;
        try {
          updated = await contactsApi.update(modal.id, payload);
        } catch (error) {
          if (!modal.localOnly || error.status !== 404) throw error;
          updated = payload;
        }
        setContacts((current) =>
          current.map((person) =>
            person.id === modal.id
              ? { ...person, ...updated, ...payload }
              : person,
          ),
        );
        setAlert({
          type: "success",
          text: modal.localOnly
            ? "Contact updated in this list."
            : "Contact updated successfully.",
        });
      }
      setModal(null);
    } catch (error) {
      setAlert({
        type: "error",
        text: `Could not save contact: ${error.message}`,
      });
    } finally {
      setSaving(false);
    }
  };

  const deleteContact = async (person) => {
    if (!window.confirm(`Delete ${person.name} from this list?`)) return;

    try {
      try {
        await contactsApi.remove(person.id);
      } catch (error) {
        if (!person.localOnly || error.status !== 404) throw error;
      }
      setContacts((current) =>
        current.filter((contact) => contact.id !== person.id),
      );
      setAlert({ type: "success", text: `${person.name} was removed.` });
    } catch (error) {
      setAlert({
        type: "error",
        text: `Could not delete contact: ${error.message}`,
      });
    }
  };

  return (
    <main className="page">
      <AppHeader />
      <ContactToolbar
        count={contacts.length}
        view={view}
        onViewChange={setView}
        onAdd={openCreate}
      />
      <SearchField value={query} onChange={setQuery} />
      {busy ? (
        <div className="loading">Gathering your people…</div>
      ) : (
        <ContactGrid
          contacts={visibleContacts}
          view={view}
          onEdit={openEdit}
          onDelete={deleteContact}
        />
      )}
      <footer>
        Made for staying a little more in touch <span>✳</span>
      </footer>
      <StatusAlert alert={alert} />
      {modal && (
        <ContactFormModal
          mode={modal.mode}
          form={form}
          saving={saving}
          onChange={updateField}
          onClose={() => setModal(null)}
          onSubmit={saveContact}
        />
      )}
    </main>
  );
}
