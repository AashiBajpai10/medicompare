const express = require("express");
const cors = require("cors");

const authRoutes = require("./routers/authRoutes");
const hospitalRoutes = require("./routers/hospitalRoutes");
const appointmentRoutes = require("./routers/appointmentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("MediCompare API is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/appointments", appointmentRoutes);

module.exports = app;