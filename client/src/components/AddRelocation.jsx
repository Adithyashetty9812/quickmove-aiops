import { useState } from "react";
import { addRelocation } from "../services/api";
import { toast } from "react-toastify";

function AddRelocation({ refresh }) {
  const [form, setForm] = useState({
    customerName: "",
    city: "",
    moveDate: "",
    apartmentStatus: "Pending",
    moverStatus: "Pending",
    utilityStatus: "Pending",
    documentationStatus: "Pending",
  });

  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  setSaving(true);

  try {
    await addRelocation(form);

    toast.success("Relocation added successfully!");

    setForm({
      customerName: "",
      city: "",
      moveDate: "",
      apartmentStatus: "Pending",
      moverStatus: "Pending",
      utilityStatus: "Pending",
      documentationStatus: "Pending",
    });

    refresh();
  } catch (err) {
    toast.error("Unable to save relocation.");
  } finally {
    setSaving(false);
  }
};

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "#ffffff",
        padding: "35px",
        borderRadius: "18px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        marginBottom: "40px",
      }}
    >
      {/* Heading */}
      <div
        style={{
          marginBottom: "30px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            color: "#1e3a8a",
            marginBottom: "8px",
          }}
        >
          ➕ Add New Relocation
        </h2>

        <p
          style={{
            color: "#6b7280",
            fontSize: "15px",
          }}
        >
          Enter customer relocation details to begin tracking the move.
        </p>
      </div>

      {/* Form Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div>
          <label style={labelStyle}>Customer Name</label>

          <input
            type="text"
            name="customerName"
            placeholder="Enter customer name"
            value={form.customerName}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>City</label>

          <input
            type="text"
            name="city"
            placeholder="Enter destination city"
            value={form.city}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Move Date</label>

          <input
            type="date"
            name="moveDate"
            value={form.moveDate}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Apartment Status</label>

          <select
            name="apartmentStatus"
            value={form.apartmentStatus}
            onChange={handleChange}
            style={inputStyle}
          >
            <option>Pending</option>
            <option>Confirmed</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Mover Status</label>

          <select
            name="moverStatus"
            value={form.moverStatus}
            onChange={handleChange}
            style={inputStyle}
          >
            <option>Pending</option>
            <option>Booked</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Utility Status</label>

          <select
            name="utilityStatus"
            value={form.utilityStatus}
            onChange={handleChange}
            style={inputStyle}
          >
            <option>Pending</option>
            <option>Completed</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Documentation Status</label>

          <select
            name="documentationStatus"
            value={form.documentationStatus}
            onChange={handleChange}
            style={inputStyle}
          >
            <option>Pending</option>
            <option>Completed</option>
          </select>
        </div>
      </div>

      {/* Button */}
      <div
        style={{
          textAlign: "center",
          marginTop: "35px",
        }}
      >
        <button
  type="submit"
  disabled={saving}
  style={{
    background: saving ? "#94a3b8" : "#2563eb",
    color: "#fff",
    border: "none",
    padding: "14px 36px",
    borderRadius: "10px",
    cursor: saving ? "not-allowed" : "pointer",
    fontSize: "16px",
    fontWeight: "600",
    transition: "0.3s",
  }}
>
  {saving ? "Saving..." : "➕ Add Relocation"}
</button>
      </div>
    </form>
  );
}

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  fontWeight: "600",
  color: "#374151",
  fontSize: "14px",
};

const inputStyle = {
  width: "100%",
  padding: "13px",
  borderRadius: "10px",
  border: "1px solid #d1d5db",
  fontSize: "15px",
  boxSizing: "border-box",
};

export default AddRelocation;