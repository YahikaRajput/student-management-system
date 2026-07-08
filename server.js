const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const morgan = require("morgan");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Serve Frontend
app.use(express.static("public"));

// Import Routes
const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");

    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server Running on http://localhost:${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log("❌ Database Connection Failed");
    console.log(err.message);
  });