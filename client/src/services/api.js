import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// =====================
// GET ALL RELOCATIONS
// =====================
export const getRelocations = () =>
  API.get("/relocations");

// =====================
// ADD RELOCATION
// =====================
export const addRelocation = (data) =>
  API.post("/relocations", data);

// =====================
// UPDATE RELOCATION
// =====================
export const updateRelocation = (id, data) =>
  API.put(`/relocations/${id}`, data);

// =====================
// DELETE RELOCATION
// =====================
export const deleteRelocation = (id) =>
  API.delete(`/relocations/${id}`);

export default API;