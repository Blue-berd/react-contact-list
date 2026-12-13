const fields = [
  ["name", "Full name", "text"],
  ["email", "Email address", "email"],
  ["phone", "Phone number", "tel"],
  ["company", "Company", "text"],
];

export default function ContactFormModal({
  mode,
  form,
  saving,
  onChange,
  onClose,
  onSubmit,
}) {
  return (
    <div
      className="overlay"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <form className="dialog" onSubmit={onSubmit}>
        <button type="button" className="close" onClick={onClose}>
          ×
        </button>
        <div className="overline">A NEW CONNECTION</div>
        <h2>{mode === "create" ? "Add a contact" : "Edit contact"}</h2>
        <p>Keep their details close at hand.</p>
        {fields.map(([key, label, type]) => (
          <label className="field" key={key}>
            {label}
            <input
              required={key === "name" || key === "email"}
              type={type}
              value={form[key]}
              onChange={(event) => onChange(key, event.target.value)}
            />
          </label>
        ))}
        <button className="primary-button submit" disabled={saving}>
          {saving
            ? "Saving…"
            : mode === "create"
              ? "Add contact"
              : "Save changes"}
        </button>
      </form>
    </div>
  );
}
