const express = require("express");
const router = express.Router();

const {
  getAllRelocations,
  addRelocation,
  updateRelocation,
  deleteRelocation,
} = require("../controllers/relocationController");

// GET all relocations
router.get("/", getAllRelocations);

// ADD new relocation
router.post("/", addRelocation);

// UPDATE relocation
router.put("/:id", updateRelocation);

// DELETE relocation
router.delete("/:id", deleteRelocation);

module.exports = router;