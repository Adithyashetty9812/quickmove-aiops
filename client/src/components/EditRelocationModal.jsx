import { useEffect, useState } from "react";
import { updateRelocation } from "../services/api";
import { toast } from "react-toastify";

function EditRelocationModal({ relocation, onClose, refresh }) {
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

    useEffect(() => {
        if (relocation) {
            setForm({
                customerName: relocation.customerName,
                city: relocation.city,
                moveDate: relocation.moveDate,
                apartmentStatus: relocation.apartmentStatus,
                moverStatus: relocation.moverStatus,
                utilityStatus: relocation.utilityStatus,
                documentationStatus: relocation.documentationStatus,
            });
        }
    }, [relocation]);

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
            await updateRelocation(relocation.id, form);

            toast.success("Relocation updated successfully!");

            refresh();
            onClose();
        } catch (error) {
            console.error(error);

            toast.error("Failed to update relocation.");
        } finally {
            setSaving(false);
        }
    };

    if (!relocation) return null;

    return (
        <div style={overlayStyle}>
            <div style={modalStyle}>
                <h2
                    style={{
                        textAlign: "center",
                        marginBottom: "10px",
                        color: "#1e3a8a",
                    }}
                >
                    ✏️ Edit Relocation
                </h2>

                <p
                    style={{
                        textAlign: "center",
                        color: "#6b7280",
                        marginBottom: "30px",
                    }}
                >
                    Update relocation details.
                </p>

                <form onSubmit={handleSubmit}>
                    <Input
                        label="Customer Name"
                        name="customerName"
                        value={form.customerName}
                        onChange={handleChange}
                    />

                    <Input
                        label="City"
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                    />

                    <Input
                        label="Move Date"
                        name="moveDate"
                        type="date"
                        value={form.moveDate}
                        onChange={handleChange}
                    />

                    <Select
                        label="Apartment Status"
                        name="apartmentStatus"
                        value={form.apartmentStatus}
                        onChange={handleChange}
                        options={["Pending", "Confirmed"]}
                    />

                    <Select
                        label="Mover Status"
                        name="moverStatus"
                        value={form.moverStatus}
                        onChange={handleChange}
                        options={["Pending", "Booked"]}
                    />

                    <Select
                        label="Utility Status"
                        name="utilityStatus"
                        value={form.utilityStatus}
                        onChange={handleChange}
                        options={["Pending", "Completed"]}
                    />

                    <Select
                        label="Documentation Status"
                        name="documentationStatus"
                        value={form.documentationStatus}
                        onChange={handleChange}
                        options={["Pending", "Completed"]}
                    />

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginTop: "25px",
                            gap: "15px",
                        }}
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            style={{
                                flex: 1,
                                padding: "12px",
                                background: "#9ca3af",
                                color: "#fff",
                                border: "none",
                                borderRadius: "8px",
                                cursor: saving ? "not-allowed" : "pointer",
                                opacity: saving ? 0.7 : 1,
                            }}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={saving}
                            style={{
                                flex: 1,
                                padding: "12px",
                                background: saving ? "#94a3b8" : "#2563eb",
                                color: "#fff",
                                border: "none",
                                borderRadius: "8px",
                                cursor: saving ? "not-allowed" : "pointer",
                                fontWeight: "600",
                            }}
                        >
                            {saving ? "Updating..." : "💾 Update"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function Input({
    label,
    name,
    value,
    onChange,
    type = "text",
}) {
    return (
        <div style={{ marginBottom: "18px" }}>
            <label style={labelStyle}>{label}</label>

            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                required
                style={inputStyle}
            />
        </div>
    );
}

function Select({
    label,
    name,
    value,
    onChange,
    options,
}) {
    return (
        <div style={{ marginBottom: "18px" }}>
            <label style={labelStyle}>{label}</label>

            <select
                name={name}
                value={value}
                onChange={onChange}
                style={inputStyle}
            >
                {options.map((option) => (
                    <option key={option}>{option}</option>
                ))}
            </select>
        </div>
    );
}

const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
};

const modalStyle = {
    background: "#fff",
    padding: "35px",
    borderRadius: "18px",
    width: "450px",
    maxWidth: "90%",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
};

const labelStyle = {
    display: "block",
    marginBottom: "6px",
    fontWeight: "600",
};

const inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    boxSizing: "border-box",
};

export default EditRelocationModal;