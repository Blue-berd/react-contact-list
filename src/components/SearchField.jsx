export default function SearchField({ value, onChange }) {
  return (
    <label className="search">
      <span>⌕</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by name, email, or company…"
      />
    </label>
  );
}
