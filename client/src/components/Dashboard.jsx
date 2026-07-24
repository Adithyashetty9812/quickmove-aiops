import { useEffect, useState } from "react";
import API, { deleteRelocation } from "../services/api";

import SummaryCards from "./SummaryCards";
import RelocationCard from "./RelocationCard";
import AddRelocation from "./AddRelocation";
import EditRelocationModal from "./EditRelocationModal";
import { toast } from "react-toastify";

function Dashboard() {
  const [relocations, setRelocations] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // NEW STATES
  const [selectedRelocation, setSelectedRelocation] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    fetchRelocations();
  }, []);

  const fetchRelocations = async () => {
  setLoading(true);

  try {
    const response = await API.get("/relocations");
    setRelocations(response.data);
  } catch (error) {
    console.error("Error fetching relocations:", error);
    toast.error("Failed to load relocations.");
  } finally {
    setLoading(false);
  }
};

  // ===========================
  // OPEN EDIT MODAL
  // ===========================
  const handleEdit = (relocation) => {
    setSelectedRelocation(relocation);
    setShowEditModal(true);
  };

  // ===========================
  // CLOSE EDIT MODAL
  // ===========================
  const closeModal = () => {
    setShowEditModal(false);
    setSelectedRelocation(null);
  };

  // ===========================
  // DELETE RELOCATION
  // ===========================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this relocation?"
    );

    if (!confirmDelete) return;

    try {
      await deleteRelocation(id);

      toast.success("Relocation deleted successfully.");

      fetchRelocations();
    } catch (error) {
      console.error(error);

      toast.error("Failed to delete relocation.");
    }
  };

  const filteredRelocations = relocations.filter((relocation) => {
    const keyword = search.toLowerCase();

    return (
      relocation.customerName.toLowerCase().includes(keyword) ||
      relocation.city.toLowerCase().includes(keyword)
    );
  });
  if (loading) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "60vh",
        fontSize: "24px",
        fontWeight: "600",
        color: "#2563eb",
      }}
    >
      ⏳ Loading Relocations...
    </div>
  );
}

  return (
    <div>
      {/* Add Relocation */}
      <AddRelocation refresh={fetchRelocations} />

      {/* Summary */}
      <SummaryCards relocations={relocations} />

      {/* Search */}
      <div
        style={{
          marginTop: "35px",
          marginBottom: "35px",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search by Customer Name or City..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "12px",
            border: "1px solid #d1d5db",
            fontSize: "16px",
            background: "#ffffff",
            boxSizing: "border-box",
          }}
        />
      </div>

      {/* Heading */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2
          style={{
            color: "#1e293b",
            margin: 0,
            fontSize: "30px",
          }}
        >
          📦 Active Relocations
        </h2>

        <span
          style={{
            background: "#2563eb",
            color: "#fff",
            padding: "8px 16px",
            borderRadius: "20px",
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          {filteredRelocations.length} Records
        </span>
      </div>

      {/* Empty State */}
      {filteredRelocations.length === 0 ? (
        <div
          style={{
            background: "#ffffff",
            padding: "40px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            color: "#6b7280",
          }}
        >
          <h2
  style={{
    marginBottom: "15px",
    color: "#1e293b",
  }}
>
  📦 No Relocations Found
</h2>

<p
  style={{
    fontSize: "16px",
    color: "#6b7280",
  }}
>
  Try another search term or add a new relocation.
</p>
        </div>
      ) : (
        <div className="relocation-grid">
          {filteredRelocations.map((relocation) => (
            <RelocationCard
              key={relocation.id}
              relocation={relocation}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {/* EDIT MODAL */}
      {showEditModal && (
        <EditRelocationModal
          relocation={selectedRelocation}
          refresh={fetchRelocations}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default Dashboard;