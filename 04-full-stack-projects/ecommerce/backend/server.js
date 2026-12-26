const express = require('express');
const mysql = require('mysql2');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

// Load .env file
dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 3000;

// Allow JSON and frontend requests
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, '../frontend/public'))); // To show your frontend

// MySQL Database connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) {
    console.log('❌ Error connecting to database:', err);
  } else {
    console.log('✅ Connected to MySQL database!');
  }
});

// Test route: See all Product
app.get('/api/products', (req, res) => {
  db.query('SELECT * FROM Product', (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});


// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

app.post('/api/add-product', (req, res) => {
  const { name, description, price, stock } = req.body;
  const sql = 'INSERT INTO Product (ProductName, descript, Price, stockQuantity) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, description, price, stock], (err, result) => {
      if (err) {
          console.error(err);
          return res.status(500).send('Error adding product');
      }
      res.status(200).send('Product added successfully');
  });
});


app.put('/api/update-product/:id', (req, res) => {
  const productId = req.params.id;
  const { name, description, price, stock } = req.body;

  const sql = `
    UPDATE Product
    SET ProductName = ?, Descript = ?, Price = ?, StockQuantity = ?
    WHERE ProductID = ?
  `;

  db.query(sql, [name, description, price, stock, productId], (err, result) => {
    if (err) {
      console.error('Update error:', err);
      res.status(500).json({ error: 'Failed to update product' });
    } else {
      res.status(200).json({ message: 'Product updated successfully' });
    }
  });
});



app.post("/api/add-user", (req, res) => {
  const { username, password, email, phoneNumber } = req.body;

  // Simple validation to ensure data exists
  if (!username || !password || !email || !phoneNumber) {
      return res.status(400).json({ success: false, message: "All fields are required" });
  }

  // SQL query to insert a new user
  const query = "INSERT INTO Users (Username, Password, Email, PhoneNumber) VALUES (?, ?, ?, ?)";
  db.query(query, [username, password, email, phoneNumber], (err, results) => {
      if (err) {
          console.error("Error adding user:", err);
          return res.status(500).json({ success: false, message: "Error adding user to the database" });
      }
      res.status(200).json({ success: true, message: "User added successfully" });
  });
});
