
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

// Allow both React development ports
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001"
];

app.use(cors({
  origin: allowedOrigins
}));

app.use(express.json());

app.use("/api/chat", require("./routes/chatRoutes"));

app.get("/", (req, res) => {
  res.send("Dhvani AI Backend is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
