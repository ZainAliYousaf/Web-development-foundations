const express = require('express');
const router = express.Router();
const db = require('../db'); // Make sure this exports your MySQL connection

// ================================
// ✅ POST: Add New Patient
// ================================
router.post('/patients', (req, res) => {
  const { name, age, gender, contact, history } = req.body;

  // Optional: Basic validation
  if (!name || !age || !gender || !contact) {
    return res.status(400).json({ message: "Please fill in all required fields" });
  }

  const query = `
    INSERT INTO patients (name, age, gender, contact, medical_history)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(query, [name, age, gender, contact, history], (err, result) => {
    if (err) {
      console.error("❌ Error inserting patient:", err);
      return res.status(500).json({ message: "Failed to add patient" });
    }
    res.status(200).json({ message: "✅ Patient added successfully" });
  });
});


// ================================
// ✅ GET: All Appointments from View
// ================================
router.get('/appointments', (req, res) => {
  db.query('SELECT * FROM view_all_appointments', (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

module.exports = router;
