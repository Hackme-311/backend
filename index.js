require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const userRoutes = require("./routes/users");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Database connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api", userRoutes);

// Server
app.listen(process.env.PORT || 5000, () => {
  console.log("Server running...");
});
