const express = require("express");
const session = require("express-session");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
  session({
    secret: "gym-counter-secret",
    resave: false,
    saveUninitialized: true,
  })
);

app.get("/", (req, res) => {
  if (typeof req.session.count === "undefined") {
    req.session.count = 0;
  }
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/api/count", (req, res) => {
  res.json({ count: req.session.count || 0 });
});

app.post("/api/update", (req, res) => {
  const { action } = req.body;
  if (typeof req.session.count === "undefined") req.session.count = 0;

  if (action === "increase") req.session.count += 1;
  else if (action === "decrease")
    req.session.count = Math.max(0, req.session.count - 1);
  else if (action === "reset") req.session.count = 0;

  res.json({ count: req.session.count });
});

app.listen(6464, () => {
  console.log(`✅ Server running at http://localhost:6464`);
});
