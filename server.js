const express = require("express");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const users = Object.create(null); // simulated database

// bcrypt throws on anything that is not text, so check first.
const isText = (...values) => values.every(v => typeof v === "string" && v);

// Register API
app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;
  if (!isText(username, password)) return res.status(400).json({ success: false, message: "Enter a username and password." });
  if (users[username]) return res.json({ success: false, message: "User already exists!" });

  const saltRounds = 10;
  const salt = await bcrypt.genSalt(saltRounds);
  const hash = await bcrypt.hash(password, salt);

  users[username] = { hash, salt };

  res.json({
    success: true,
    password,
    salt,
    hash,
    message: "User registered successfully!"
  });
});

// Login API
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  if (!isText(username, password)) return res.status(400).json({ success: false, message: "Enter a username and password." });
  const user = users[username];
  if (!user) return res.json({ success: false, message: "User not found!" });

  const match = await bcrypt.compare(password, user.hash);
  if (match) {
    res.json({
      success: true,
      message: "Login successful!",
      password,
      salt: user.salt,
      hash: user.hash
    });
  } else {
    res.json({ success: false, message: "Incorrect password!" });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
