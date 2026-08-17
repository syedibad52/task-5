const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
const PORT = 3000;

// Backend URL - uses Docker service name when running in Docker Compose
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Home route - renders the form
app.get("/", (req, res) => {
  res.render("index", { response: null, error: null });
});

// Form submission route - forwards data to Flask backend
app.post("/submit", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const result = await axios.post(`${BACKEND_URL}/submit`, {
      name,
      email,
      message,
    });

    res.render("index", {
      response: result.data,
      error: null,
    });
  } catch (err) {
    const errorMessage =
      err.response?.data?.error || "Failed to connect to the backend server.";
    res.render("index", {
      response: null,
      error: errorMessage,
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Frontend server running at http://localhost:${PORT}`);
  console.log(`Backend URL: ${BACKEND_URL}`);
});
