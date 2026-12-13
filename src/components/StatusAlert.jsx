export default function StatusAlert({ alert }) {
  if (!alert) return null;

  return (
    <div className={`alert ${alert.type}`} role="status">
      {alert.type === "success" ? "✓" : "!"} &nbsp; {alert.text}
    </div>
  );
}
