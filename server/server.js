const express = require("express");
const cors = require("cors");

const relocationRoutes = require("./routes/relocationRoutes");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("🚀 QuickMove AI Ops Backend is Running...");
});

// API Routes
app.use("/api/relocations", relocationRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});