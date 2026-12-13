export default function ContactCard({ person, index, onEdit, onDelete }) {
  const initials = person.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <article className="contact-card">
      <div className={`contact-avatar color-${index % 6}`}>{initials}</div>
      <div className="card-menu">
        <button
          aria-label={`Edit ${person.name}`}
          onClick={() => onEdit(person)}
        >
          ✎
        </button>
        <button
          aria-label={`Delete ${person.name}`}
          onClick={() => onDelete(person)}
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
  );
}
