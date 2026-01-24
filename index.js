require("dotenv").config()

const express = require("express");

const app = express();
const PORT = process.env.PORT;


/* Middleware to parse JSON bodies */
app.use(express.json());

/* GET route */
app.get("/", (req, res) => {
  res.send("My week 2 API");
});

/* POST route: /user */
app.post("/user", (req, res) => {
  const { name, email } = req.body;

  // Error handling for missing data
  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required",
    });
  }

  res.send(`Hello ${name}`);
});

/* GET route with params */
app.get("/user/:id", (req, res) => {
  const { id } = req.params;

  res.send(`User ${id} profile`);
});

/* Start server */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
