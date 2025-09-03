import express from "express";
import sqlite3 from "sqlite3";
import cors from "cors";

const app = express();
const PORT = 4000;

const db = new sqlite3.Database("./data.db");
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT,
    last_name TEXT,
    phone TEXT,
    city TEXT,
    state TEXT,
    pincode TEXT
  )`);
});

app.use(cors());
app.use(express.json());

// Create
app.post("/customers", (req, res) => {
  const { first_name, last_name, phone, city, state, pincode } = req.body;
  db.run(
    "INSERT INTO customers (first_name,last_name,phone,city,state,pincode) VALUES (?,?,?,?,?,?)",
    [first_name, last_name, phone, city, state, pincode],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// Read all
app.get("/customers", (req, res) => {
  db.all("SELECT * FROM customers", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Read one
app.get("/customers/:id", (req, res) => {
  db.get("SELECT * FROM customers WHERE id=?", [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row);
  });
});

// Update
app.put("/customers/:id", (req, res) => {
  const { first_name, last_name, phone, city, state, pincode } = req.body;
  db.run(
    "UPDATE customers SET first_name=?, last_name=?, phone=?, city=?, state=?, pincode=? WHERE id=?",
    [first_name, last_name, phone, city, state, pincode, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
});

// Delete
app.delete("/customers/:id", (req, res) => {
  db.run("DELETE FROM customers WHERE id=?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
