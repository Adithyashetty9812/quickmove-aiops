import "../App.css";

function SummaryCards({ relocations }) {
  const total = relocations.length;

  const high = relocations.filter((r) => r.risk === "High").length;

  const medium = relocations.filter((r) => r.risk === "Medium").length;

  const low = relocations.filter((r) => r.risk === "Low").length;

  const avg = total
    ? Math.round(
        relocations.reduce((sum, relocation) => sum + relocation.progress, 0) /
          total
      )
    : 0;

  return (
    <div className="summary-grid">
      <SummaryCard
        title="📦 Total Relocations"
        value={total}
        color="#2563eb"
      />

      <SummaryCard
        title="🔴 High Risk"
        value={high}
        color="#ef4444"
      />

      <SummaryCard
        title="🟡 Medium Risk"
        value={medium}
        color="#f59e0b"
      />

      <SummaryCard
        title="🟢 Low Risk"
        value={low}
        color="#22c55e"
      />

      <SummaryCard
        title="📊 Average Progress"
        value={`${avg}%`}
        color="#7c3aed"
      />
    </div>
  );
}

function SummaryCard({ title, value, color }) {
  return (
    <div
      className="card"
      style={{
        borderTop: `5px solid ${color}`,
      }}
    >
      <h3
        style={{
          color: "#6b7280",
          fontSize: "15px",
          marginBottom: "15px",
          fontWeight: "600",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          color: color,
          fontSize: "36px",
          margin: 0,
          fontWeight: "700",
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default SummaryCards;