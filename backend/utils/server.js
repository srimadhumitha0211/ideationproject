// Import dependencies
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Initialize app
const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI=process.env.MONGODB_URI

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Atlas connection
const uri = process.env.MONGODB_URI; // We'll set this in .env
mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected successfully!"))
.catch((err) => console.log("MongoDB connection error:", err));

// Simple test route
app.get("/", (req, res) => {
    res.send("Hello! Server is running.");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
