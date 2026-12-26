const express = require('express');
const router = express.Router();
const db = require('../db'); // Assuming you’ve exported MySQL connection here

router.post('/api/patients', (req, res) => {
  const { name, age, gender, contact, history } = req.body;

  const query = "INSERT INTO patients (name, age, gender, contact, medical_history) VALUES (?, ?, ?, ?, ?)";
  db.query(query, [name, age, gender, contact, history], (err, result) => {
    if (err) {
      console.error("Database insert error:", err);
      return res.status(500).json({ message: "Failed to add patient" });
    }
    res.status(200).json({ message: "Patient added successfully" });
  });
});

module.exports = router;
