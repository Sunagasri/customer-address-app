const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all customers
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM customers ORDER BY id DESC';
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ customers: rows });
  });
});

// Get single customer
router.get('/:id', (req, res) => {
  const sql = 'SELECT * FROM customers WHERE id = ?';
  db.get(sql, [req.params.id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Customer not found' });
      return;
    }
    res.json({ customer: row });
  });
});

// Create new customer
router.post('/', (req, res) => {
  const { first_name, last_name, phone_number, email } = req.body;
  
  // Validation
  if (!first_name || !last_name || !phone_number) {
    return res.status(400).json({ error: 'First name, last name, and phone number are required' });
  }

  const sql = `INSERT INTO customers (first_name, last_name, phone_number, email) 
               VALUES (?, ?, ?, ?)`;
  
  db.run(sql, [first_name, last_name, phone_number, email], function(err) {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(400).json({ error: 'Phone number or email already exists' });
      }
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({
      message: 'Customer created successfully',
      customerId: this.lastID,
      customer: { id: this.lastID, first_name, last_name, phone_number, email }
    });
  });
});

// Update customer
router.put('/:id', (req, res) => {
  const { first_name, last_name, phone_number, email } = req.body;
  const sql = `UPDATE customers 
               SET first_name = ?, last_name = ?, phone_number = ?, email = ?, updated_at = CURRENT_TIMESTAMP 
               WHERE id = ?`;
  
  db.run(sql, [first_name, last_name, phone_number, email, req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Customer not found' });
      return;
    }
    res.json({ message: 'Customer updated successfully' });
  });
});

// Delete customer
router.delete('/:id', (req, res) => {
  const sql = 'DELETE FROM customers WHERE id = ?';
  
  db.run(sql, [req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Customer not found' });
      return;
    }
    res.json({ message: 'Customer deleted successfully' });
  });
});

module.exports = router;