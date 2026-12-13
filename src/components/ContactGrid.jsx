import ContactCard from "./ContactCard";

export default function ContactGrid({ contacts, view, onEdit, onDelete }) {
  if (!contacts.length) {
    return <div className="empty">No contacts found. Try another search.</div>;
  }

  return (
    <section className={`contact-grid ${view === "list" ? "list-view" : ""}`}>
      {contacts.map((person, index) => (
        <ContactCard
          key={person.id}
          person={person}
          index={index}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
