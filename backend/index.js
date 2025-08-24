const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const connectDB = require("./config/database");
const userRoute = require("./routes/userRoute");
const messageRoute = require("./routes/messageRoute");
const { app, server } = require("./socket/socket");
const { initSocket } = require("./socket/socket");
const http = require("http");

dotenv.config();




const PORT = process.env.PORT || 8080;

const corsOptions = {
  origin: "http://localhost:5173", // or 5173 for Vite
  credentials: true,
};

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(cors(corsOptions));

// Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/message", messageRoute);

// Start Server
server.listen(PORT, () => {
  connectDB();
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
