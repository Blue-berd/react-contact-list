export default function ContactToolbar({ count, view, onViewChange, onAdd }) {
  return (
    <section className="list-toolbar">
      <div>
        <h2>
          Your contacts <span>{count}</span>
        </h2>
        <p>Keep your favorite people close.</p>
      </div>
      <div className="toolbar-actions">
        <div className="view-switch" role="group" aria-label="Contact display">
          <button
            type="button"
            className={view === "grid" ? "active" : ""}
            aria-pressed={view === "grid"}
            onClick={() => onViewChange("grid")}
          >
            <span aria-hidden="true">▦</span> Grid
          </button>
          <button
            type="button"
            className={view === "list" ? "active" : ""}
            aria-pressed={view === "list"}
            onClick={() => onViewChange("list")}
          >
            <span aria-hidden="true">☷</span> List
          </button>
        </div>
        <button className="primary-button" onClick={onAdd}>
          ＋ <span>Add contact</span>
        </button>
      </div>
    </section>
  );
}
