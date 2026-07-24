function RelocationCard({ relocation, onDelete, onEdit }) {
  const riskColor =
    relocation.risk === "High"
      ? "#ef4444"
      : relocation.risk === "Medium"
      ? "#f59e0b"
      : "#22c55e";

  const riskIcon =
    relocation.risk === "High"
      ? "🔴"
      : relocation.risk === "Medium"
      ? "🟡"
      : "🟢";

  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "18px",
        padding: "25px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        transition: "0.3s ease",
        border: "1px solid #eef2f7",
      }}
    >
      {/* Customer Name */}
      <h2
        style={{
          margin: 0,
          textAlign: "center",
          color: "#1e293b",
          fontSize: "28px",
          fontWeight: "700",
        }}
      >
        {relocation.customerName}
      </h2>

      {/* City & Date */}
      <div
        style={{
          marginTop: "18px",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "10px",
          color: "#4b5563",
          fontSize: "15px",
        }}
      >
        <span>
          📍 <strong>City:</strong> {relocation.city}
        </span>

        <span>
          📅 <strong>Move Date:</strong> {relocation.moveDate}
        </span>
      </div>

      <hr
        style={{
          margin: "22px 0",
          border: "none",
          borderTop: "1px solid #e5e7eb",
        }}
      />

      {/* Status */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "12px",
          marginBottom: "22px",
        }}
      >
        <StatusBox title="🏢 Apartment" value={relocation.apartmentStatus} />
        <StatusBox title="🚚 Mover" value={relocation.moverStatus} />
        <StatusBox title="⚡ Utilities" value={relocation.utilityStatus} />
        <StatusBox title="📄 Documents" value={relocation.documentationStatus} />
      </div>

      {/* Progress */}
      <div style={{ marginBottom: "25px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "8px",
            fontWeight: "600",
            color: "#374151",
          }}
        >
          <span>📈 Progress</span>
          <span>{relocation.progress}%</span>
        </div>

        <div
          style={{
            height: "12px",
            background: "#e5e7eb",
            borderRadius: "25px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${relocation.progress}%`,
              background: "#2563eb",
              height: "100%",
            }}
          />
        </div>
      </div>

      {/* Risk */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "25px",
        }}
      >
        <span
          style={{
            background: riskColor,
            color: "#fff",
            padding: "10px 24px",
            borderRadius: "25px",
            fontWeight: "600",
            fontSize: "15px",
          }}
        >
          {riskIcon} {relocation.risk} Risk
        </span>
      </div>

      {/* AI Recommendation */}
      <div
        style={{
          background: "#eff6ff",
          borderLeft: "5px solid #2563eb",
          padding: "18px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <h4
          style={{
            margin: "0 0 10px 0",
            color: "#1e3a8a",
          }}
        >
          🤖 AI Recommendation
        </h4>

        <p
          style={{
            margin: 0,
            color: "#374151",
            lineHeight: "1.6",
          }}
        >
          {relocation.recommendation}
        </p>
      </div>

      {/* Buttons */}
      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <button
          onClick={() => onEdit(relocation)}
          style={{
            flex: 1,
            background: "#2563eb",
            color: "#ffffff",
            border: "none",
            padding: "12px",
            borderRadius: "10px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          ✏️ Edit
        </button>

        <button
          onClick={() => onDelete(relocation.id)}
          style={{
            flex: 1,
            background: "#ef4444",
            color: "#ffffff",
            border: "none",
            padding: "12px",
            borderRadius: "10px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

function StatusBox({ title, value }) {
  const completed =
    value === "Completed" ||
    value === "Confirmed" ||
    value === "Booked";

  return (
    <div
      style={{
        background: completed ? "#ecfdf5" : "#fef3c7",
        border: `1px solid ${completed ? "#bbf7d0" : "#fde68a"}`,
        borderRadius: "10px",
        padding: "12px",
      }}
    >
      <div
        style={{
          fontSize: "13px",
          color: "#6b7280",
          marginBottom: "6px",
        }}
      >
        {title}
      </div>

      <strong
        style={{
          color: completed ? "#15803d" : "#b45309",
        }}
      >
        {value}
      </strong>
    </div>
  );
}

export default RelocationCard;