// index.js

const express = require("express");
const { rateLimiter } = require("./middleware");

const app = express();
const PORT = process.env.PORT || 3000;

// Global middleware to apply rate limiting
app.use(rateLimiter);

// Sample route
app.get("/", (req, res) => {
  res.send("Hello, World! 🌍");
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
