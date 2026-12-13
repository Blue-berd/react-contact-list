import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { contactsApi } from "./services/contactsApi";
import "./styles.css";

const blank = { name: "", email: "", phone: "", company: "" };
function ContactApp() {
  const [contacts, setContacts] = useState([]);
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(blank);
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
    if (alert) {
      const timer = setTimeout(() => setAlert(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [alert]);
  const visible = useMemo(
    () =>
      contacts.filter((person) =>
        `${person.name} ${person.email} ${person.company?.name}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [contacts, query],
  );
  const openCreate = () => {
    setForm(blank);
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
  const save = async (event) => {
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
  const remove = async (person) => {
    if (!window.confirm(`Delete ${person.name} from this list?`)) return;
    try {
      try {
        await contactsApi.remove(person.id);
      } catch (error) {
        if (!person.localOnly || error.status !== 404) throw error;
      }
      setContacts((current) => current.filter((item) => item.id !== person.id));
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
      <header className="header">
        <a className="logo" href="#top">
          <span>p</span> people<span className="logo-dot">.</span>
        </a>
        <div className="header-right">
          <span className="user-pill">
            <i>JS</i> Jay Sardar
          </span>
        </div>
      </header>
      <div className="brand-mark" aria-hidden="true">
        <span className="brand-mark-icon">
          <span />
          <span />
          <span />
        </span>
        <span>people</span>
      </div>
      <section className="list-toolbar">
        <div>
          <h2>
            Your contacts <span>{contacts.length}</span>
          </h2>
          <p>Keep your favorite people close.</p>
        </div>
        <div className="toolbar-actions">
          <div className="view-switch" role="group" aria-label="Contact display">
            <button
              type="button"
              className={view === "grid" ? "active" : ""}
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
            >
              <span aria-hidden="true">▦</span> Grid
            </button>
            <button
              type="button"
              className={view === "list" ? "active" : ""}
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
            >
              <span aria-hidden="true">☷</span> List
            </button>
          </div>
          <button className="primary-button" onClick={openCreate}>
            ＋ <span>Add contact</span>
          </button>
        </div>
      </section>
      <label className="search">
        <span>⌕</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, email, or company…"
        />
      </label>
      {busy ? (
        <div className="loading">Gathering your people…</div>
      ) : (
        <section className={`contact-grid ${view === "list" ? "list-view" : ""}`}>
          {visible.map((person, index) => (
            <article className="contact-card" key={person.id}>
              <div className={`contact-avatar color-${index % 6}`}>
                {person.name
                  .split(" ")
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div className="card-menu">
                <button
                  aria-label={`Edit ${person.name}`}
                  onClick={() => openEdit(person)}
                >
                  ✎
                </button>
                <button
                  aria-label={`Delete ${person.name}`}
                  onClick={() => remove(person)}
                >
                  ×
                </button>
              </div>
              <h3>{person.name}</h3>
              <p className="company">{person.company?.name || "Independent"}</p>
              <div className="contact-details">
                <a href={`mailto:${person.email}`}>
                  ✉ <span>{person.email}</span>
                </a>
                <a href={`tel:${person.phone}`}>
                  ⌕ <span>{person.phone}</span>
                </a>
              </div>
            </article>
          ))}
          {!visible.length && (
            <div className="empty">No contacts found. Try another search.</div>
          )}
        </section>
      )}
      <footer>
        Made for staying a little more in touch <span>✳</span>
      </footer>
      {alert && (
        <div className={`alert ${alert.type}`} role="status">
          {alert.type === "success" ? "✓" : "!"} &nbsp; {alert.text}
        </div>
      )}
      {modal && (
        <div
          className="overlay"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setModal(null)
          }
        >
          <form className="dialog" onSubmit={save}>
            <button
              type="button"
              className="close"
              onClick={() => setModal(null)}
            >
              ×
            </button>
            <div className="overline">A NEW CONNECTION</div>
            <h2>
              {modal.mode === "create" ? "Add a contact" : "Edit contact"}
            </h2>
            <p>Keep their details close at hand.</p>
            {[
              ["name", "Full name", "text"],
              ["email", "Email address", "email"],
              ["phone", "Phone number", "tel"],
              ["company", "Company", "text"],
            ].map(([key, label, type]) => (
              <label className="field" key={key}>
                {label}
                <input
                  required={key === "name" || key === "email"}
                  type={type}
                  value={form[key]}
                  onChange={(event) =>
                    setForm({ ...form, [key]: event.target.value })
                  }
                />
              </label>
            ))}
            <button className="primary-button submit" disabled={saving}>
              {saving
                ? "Saving…"
                : modal.mode === "create"
                  ? "Add contact"
                  : "Save changes"}
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
createRoot(document.getElementById("root")).render(<ContactApp />);
