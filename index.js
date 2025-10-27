const express = require("express");
const cors = require("cors"); // ✅ You forgot to import this
require("dotenv").config();

const connectDb = require("./config/db");
const userroutes = require("./routes/userroutes");

const app = express();

// ✅ Middleware
app.use(express.json());

// ✅ CORS setup (fix spelling and options)
app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true
  })
);

// ✅ Connect MongoDB
connectDb();

// ✅ Default route
app.get("/", (req, res) => {
  res.send("Welcome to login page");
});

// ✅ API routes
app.use("/api", userroutes);

// ✅ Start server
app.listen(process.env.PORT, () => {
  console.log(`✅ Listening at port ${process.env.PORT}`);
});
