const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

const DATA_PATH = path.join(__dirname, "data.json");

// ---------- helpers ----------
function readData() {
  try {
    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    if (!parsed.objects || !Array.isArray(parsed.objects)) return { objects: [] };
    return parsed;
  } catch (err) {
    // if file missing or broken, fallback
    return { objects: [] };
  }
}

function writeData(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), "utf-8");
}

function nextId(objects) {
  // auto-increment numeric id
  let max = 0;
  for (const obj of objects) {
    if (typeof obj.id === "number" && obj.id > max) max = obj.id;
  }
  return max + 1;
}

// ---------- demo routes ----------
app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/hello", (req, res) => {
  res.json({ message: "Hello from server!" });
});

app.get("/time", (req, res) => {
  res.json({ time: new Date().toISOString() });
});

app.get("/status", (req, res) => {
  res.status(200).json({ status: "OK" });
});

// ---------- CRUD routes for objects ----------
app.get("/objects", (req, res) => {
  const data = readData();
  res.json(data.objects);
});

app.post("/objects", (req, res) => {
  const { name } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "Field 'name' is required (string)." });
  }

  const data = readData();
  const obj = {
    id: nextId(data.objects),
    name: name.trim()
  };

  data.objects.push(obj);
  writeData(data);

  res.status(201).json(obj);
});

app.put("/objects/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

  const { name } = req.body;
  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "Field 'name' is required (string)." });
  }

  const data = readData();
  const idx = data.objects.findIndex((o) => o.id === id);

  if (idx === -1) return res.status(404).json({ error: "Object not found" });

  data.objects[idx].name = name.trim();
  writeData(data);

  res.json(data.objects[idx]);
});

app.delete("/objects/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

  const data = readData();
  const before = data.objects.length;
  data.objects = data.objects.filter((o) => o.id !== id);

  if (data.objects.length === before) {
    return res.status(404).json({ error: "Object not found" });
  }

  writeData(data);
  res.json({ success: true });
});

// ---------- start ----------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
