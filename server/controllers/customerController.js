const db = require('../config/database');

// Get all customers with pagination
exports.getAllCustomers = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;
  
  const sql = `SELECT * FROM customers LIMIT ? OFFSET ?`;
  
  db.all(sql, [limit, offset], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({
      customers: rows,
      page,
      limit,
      total: rows.length
    });
  });
};

// Create a new customer
exports.createCustomer = (req, res) => {
  const { first_name, last_name, phone_number, email } = req.body;
  
  // Validation
  if (!first_name || !last_name || !phone_number) {
    return res.status(400).json({ error: 'First name, last name, and phone number are required' });
  }
  
  const sql = `INSERT INTO customers (first_name, last_name, phone_number, email) 
               VALUES (?, ?, ?, ?)`;
  
  db.run(sql, [first_name, last_name, phone_number, email], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({
      message: 'Customer created successfully',
      customerId: this.lastID
    });
  });
};

// Implement other controller methods similarly...