const fs = require("fs");
const path = require("path");
const {
  calculateProgress,
  calculateRisk,
  generateRecommendation,
} = require("../utils/aiEngine");

const filePath = path.join(__dirname, "../data/relocations.json");

// Read JSON File
const readData = () => {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
};

// Write JSON File
const writeData = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// ======================
// GET ALL RELOCATIONS
// ======================
const getAllRelocations = (req, res) => {
  const relocations = readData();

  const enrichedRelocations = relocations.map((relocation) => ({
    ...relocation,
    progress: calculateProgress(relocation),
    risk: calculateRisk(relocation),
    recommendation: generateRecommendation(relocation),
  }));

  res.json(enrichedRelocations);
};

// ======================
// ADD RELOCATION
// ======================
const addRelocation = (req, res) => {
  const {
    customerName,
    city,
    moveDate,
    apartmentStatus,
    moverStatus,
    utilityStatus,
    documentationStatus,
  } = req.body;

  if (
    !customerName ||
    !city ||
    !moveDate ||
    !apartmentStatus ||
    !moverStatus ||
    !utilityStatus ||
    !documentationStatus
  ) {
    return res.status(400).json({
      message: "All fields are required.",
    });
  }

  const relocations = readData();

  const newRelocation = {
    id: relocations.length
      ? Math.max(...relocations.map((r) => r.id)) + 1
      : 1,
    customerName,
    city,
    moveDate,
    apartmentStatus,
    moverStatus,
    utilityStatus,
    documentationStatus,
  };

  relocations.push(newRelocation);

  writeData(relocations);

  res.status(201).json({
    message: "Relocation added successfully!",
    relocation: newRelocation,
  });
};

// ======================
// UPDATE RELOCATION
// ======================
const updateRelocation = (req, res) => {
  const id = Number(req.params.id);

  const {
    customerName,
    city,
    moveDate,
    apartmentStatus,
    moverStatus,
    utilityStatus,
    documentationStatus,
  } = req.body;

  const relocations = readData();

  const index = relocations.findIndex((r) => r.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Relocation not found.",
    });
  }

  relocations[index] = {
    ...relocations[index],
    customerName,
    city,
    moveDate,
    apartmentStatus,
    moverStatus,
    utilityStatus,
    documentationStatus,
  };

  writeData(relocations);

  res.json({
    message: "Relocation updated successfully.",
    relocation: relocations[index],
  });
};

// ======================
// DELETE RELOCATION
// ======================
const deleteRelocation = (req, res) => {
  const id = Number(req.params.id);

  const relocations = readData();

  const relocation = relocations.find((r) => r.id === id);

  if (!relocation) {
    return res.status(404).json({
      message: "Relocation not found.",
    });
  }

  const updatedRelocations = relocations.filter((r) => r.id !== id);

  writeData(updatedRelocations);

  res.json({
    message: "Relocation deleted successfully.",
  });
};

module.exports = {
  getAllRelocations,
  addRelocation,
  updateRelocation,
  deleteRelocation,
};