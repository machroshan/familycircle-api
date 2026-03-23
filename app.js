const express = require("express");
const app = express();

app.use(express.json());

// Mock users data
const users = [
  { username: "roshan", password: "1234", dob: "2000-05-10" },
  { username: "admin", password: "admin123", dob: "1980-01-01" }
];

// Home API
app.get("/", (req, res) => {
  res.send("API is working!");
});

// 🔐 LOGIN API
app.get("/familycircle/api/login", (req, res) => {
  const { username, password } = req.query;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    return res.json({ message: "Login successful" });
  }

  res.status(401).json({ message: "Invalid username or password" });
});

// 📝 SIGNUP API
app.post("/familycircle/api/signup", (req, res) => {
  const { username, password, dob } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const exists = users.find((u) => u.username === username);

  if (exists) {
    return res.status(400).json({ message: "User already exists" });
  }

  users.push({ username, password, dob });

  res.json({ message: "Signup successful" });
});

// 🔍 CHECK API (Username + Age)
app.get("/familycircle/api/check", (req, res) => {
  const { username, ageeligibility } = req.query;

  // Username check
  if (username) {
    const exists = users.find((u) => u.username === username);
    return res.json({ available: !exists });
  }

  // Age eligibility check
  if (ageeligibility) {
    const dob = new Date(ageeligibility);
    const age = new Date().getFullYear() - dob.getFullYear();

    const isSenior = age >= 60;
    return res.json({ seniorCitizen: isSenior });
  }

  res.status(400).json({ message: "Invalid query" });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});