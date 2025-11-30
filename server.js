const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// =======================
// Middleware
// =======================
app.use(express.json({ limit: "10mb" })); // ⭐ حماية أفضل للـ JSON

app.use(
  cors({
    origin: "*", // عدلها عند الرفع لو عايز
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// =======================
// Routes
// =======================
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes"); // ⭐ جديد

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes); // ⭐ جديد

// =======================
// Test Route
// =======================
app.get("/", (req, res) => {
  res.send("REAPER API is running...");
});

// =======================
// Start Server + DB
// =======================
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URL, {
    serverSelectionTimeoutMS: 5000,
  })
  .then(() => {
    console.log("MongoDB Connected ✔");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`REAPER API running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("DB Error:", err);
  });
