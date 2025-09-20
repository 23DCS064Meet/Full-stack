const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// EJS for rendering
app.set("view engine", "ejs");

// Show tax form
app.get("/", (req, res) => {
  res.render("index", { total: null, error: null });
});

// Handle form submission
app.post("/submit", (req, res) => {
  const income1 = parseFloat(req.body.income1);
  const income2 = parseFloat(req.body.income2);

  // Validate inputs
  if (isNaN(income1) || isNaN(income2)) {
    return res.render("index", { total: null, error: "❌ Please enter valid numbers!" });
  }

  const totalIncome = income1 + income2;

  res.render("index", { total: `💰 Total Income: ₹${totalIncome}`, error: null });
});

// Start server
app.listen(3000, () => {
  console.log("Tax form running at http://localhost:3000");
});
