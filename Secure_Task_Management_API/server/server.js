require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const taskRoutes = require("./routes/taskRoutes");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes=require("./routes/dashboardRoutes");

const connectDB = require("./config/db");


const app = express();

connectDB();


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/dashboard",dashboardRoutes);


// Test Route
app.get("/", (req, res) => {
    res.send("Secure Task Management API is running");
});


// Server Port
const PORT = process.env.PORT || 5000;

app.use((err,req,res,next)=>{
    res.status(500).json({
        message:err.message
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

const errorHandler = require("./middleware/errorMiddleware");

app.use(errorHandler);