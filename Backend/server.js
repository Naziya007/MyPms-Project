require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db.js");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB Connect
connectDB();

// Routes
app.use("/api/auth", require("./routes/Authroutes"));
app.use("/api", require("./routes/Protectedroutes"));
app.use("/api/auth", require("./routes/logoutroutes.js"));
app.use("/api", require("./routes/uploadroutes.js"));



app.get("/", (req, res) => res.send("API running"));

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
