import React, { useEffect, useState } from "react";

const API = "http://localhost:4000";

export default function App() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({});
  const [editingId, setEditingId] = useState(null);

  // Load customers
  function loadCustomers() {
    fetch(API + "/customers")
      .then((r) => r.json())
      .then(setCustomers);
  }
  useEffect(() => {
    loadCustomers();
  }, []);

  // Create
  function createCustomer() {
    fetch(API + "/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((r) => r.json())
      .then(() => {
        alert("Customer created!");
        setForm({});
        loadCustomers();
      });
  }

  // Update
  function updateCustomer() {
    fetch(API + "/customers/" + editingId, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((r) => r.json())
      .then(() => {
        alert("Customer updated!");
        setForm({});
        setEditingId(null);
        loadCustomers();
      });
  }

  // Delete
  function deleteCustomer(id) {
    if (!window.confirm("Delete this customer?")) return;
    fetch(API + "/customers/" + id, { method: "DELETE" })
      .then((r) => r.json())
      .then(() => {
        alert("Deleted!");
        loadCustomers();
      });
  }

  // Edit (Get by ID)
  function editCustomer(id) {
    fetch(API + "/customers/" + id)
      .then((r) => r.json())
      .then((c) => {
        setForm(c);
        setEditingId(c.id);
      });
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f4f6f8", minHeight: "100vh", padding: "20px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", background: "#fff", borderRadius: "8px", padding: "20px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <h1 style={{ textAlign: "center", color: "#2c3e50" }}>Customer Management</h1>

        {/* Form */}
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ color: "#34495e" }}>{editingId ? "Edit Customer" : "Add Customer"}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <input placeholder="First Name" value={form.first_name || ""} onChange={e=>setForm({...form, first_name:e.target.value})} style={inputStyle}/>
            <input placeholder="Last Name" value={form.last_name || ""} onChange={e=>setForm({...form, last_name:e.target.value})} style={inputStyle}/>
            <input placeholder="Phone" value={form.phone || ""} onChange={e=>setForm({...form, phone:e.target.value})} style={inputStyle}/>
            <input placeholder="City" value={form.city || ""} onChange={e=>setForm({...form, city:e.target.value})} style={inputStyle}/>
            <input placeholder="State" value={form.state || ""} onChange={e=>setForm({...form, state:e.target.value})} style={inputStyle}/>
            <input placeholder="Pincode" value={form.pincode || ""} onChange={e=>setForm({...form, pincode:e.target.value})} style={inputStyle}/>
          </div>
          <div style={{ marginTop: "10px" }}>
            {editingId ? (
              <>
                <button style={btnPrimary} onClick={updateCustomer}>Update</button>
                <button style={btnSecondary} onClick={() => { setForm({}); setEditingId(null); }}>Cancel</button>
              </>
            ) : (
              <button style={btnPrimary} onClick={createCustomer}>Add</button>
            )}
          </div>
        </div>

        {/* Table */}
        <h2 style={{ color: "#34495e" }}>Customer List</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "6px", overflow: "hidden" }}>
          <thead style={{ background: "#2c3e50", color: "#fff" }}>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>City</th>
              <th style={thStyle}>State</th>
              <th style={thStyle}>Pincode</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign: "center", padding: "10px" }}>No customers yet</td></tr>
            ) : (
              customers.map((c) => (
                <tr key={c.id} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={tdStyle}>{c.id}</td>
                  <td style={tdStyle}>{c.first_name} {c.last_name}</td>
                  <td style={tdStyle}>{c.phone}</td>
                  <td style={tdStyle}>{c.city}</td>
                  <td style={tdStyle}>{c.state}</td>
                  <td style={tdStyle}>{c.pincode}</td>
                  <td style={tdStyle}>
                    <button style={btnSmall} onClick={() => editCustomer(c.id)}>Edit</button>
                    <button style={btnDanger} onClick={() => deleteCustomer(c.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Styles
const inputStyle = { padding: "10px", borderRadius: "6px", border: "1px solid #ccc", width: "100%" };
const btnPrimary = { background: "#3498db", color: "#fff", padding: "8px 14px", border: "none", borderRadius: "6px", marginRight: "8px", cursor: "pointer" };
const btnSecondary = { background: "#95a5a6", color: "#fff", padding: "8px 14px", border: "none", borderRadius: "6px", cursor: "pointer" };
const btnSmall = { background: "#2ecc71", color: "#fff", padding: "5px 10px", border: "none", borderRadius: "4px", marginRight: "5px", cursor: "pointer" };
const btnDanger = { background: "#e74c3c", color: "#fff", padding: "5px 10px", border: "none", borderRadius: "4px", cursor: "pointer" };
const thStyle = { padding: "10px", textAlign: "left" };
const tdStyle = { padding: "10px" };
