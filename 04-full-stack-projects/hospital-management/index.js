const express = require('express');
const cors = require('cors');
const db = require('./db');           // MySQL connection
const routes = require('./routes/api'); // All routes here

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serves HTML/CSS/JS from public folder

// Route Middleware
app.use('/api', routes);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

