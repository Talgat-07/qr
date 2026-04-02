const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const LOG_DIR = path.join(__dirname, "logs");
const LOG_FILE = path.join(LOG_DIR, "app.log");

function log(message) {
  const line = `[${new Date().toISOString()}] ${message}\n`;
  console.log(line.trim());
  try {
    fs.mkdirSync(LOG_DIR, { recursive: true });
    fs.appendFileSync(LOG_FILE, line);
  } catch (err) {
    console.error("Failed to write log file:", err);
  }
}

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.post("/api/scan", (req, res) => {
  const { code } = req.body || {};

  if (!code || typeof code !== "string") {
    log("WARN Invalid scan payload");
    return res.status(400).json({ ok: false, error: "Invalid code" });
  }

  log(`SCAN ${code}`);

  return res.json({ ok: true });
});

app.listen(PORT, () => {
  log(`Server running on http://localhost:${PORT}`);
});
