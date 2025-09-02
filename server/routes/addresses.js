const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all addresses for a customer
router.get('/customer/:customerId', (req, res) => {
  const sql = 'SELECT * FROM addresses WHERE customer_id = ? ORDER BY is_primary DESC, id DESC';
  db.all(sql, [req.params.customerId], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ addresses: rows });
  });
});

// Create new address
router.post('/', (req, res) => {
  const { customer_id, address_line1, address_line2, city, state, pin_code, is_primary } = req.body;
  
  // Validation
  if (!customer_id || !address_line1 || !city || !state || !pin_code) {
    return res.status(400).json({ error: 'Customer ID, address line 1, city, state, and pin code are required' });
  }

  const sql = `INSERT INTO addresses (customer_id, address_line1, address_line2, city, state, pin_code, is_primary) 
               VALUES (?, ?, ?, ?, ?, ?, ?)`;
  
  db.run(sql, [customer_id, address_line1, address_line2, city, state, pin_code, is_primary || 0], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({
      message: 'Address created successfully',
      addressId: this.lastID
    });
  });
});

// Update address
router.put('/:id', (req, res) => {
  const { address_line1, address_line2, city, state, pin_code, is_primary } = req.body;
  const sql = `UPDATE addresses 
               SET address_line1 = ?, address_line2 = ?, city = ?, state = ?, pin_code = ?, is_primary = ?, updated_at = CURRENT_TIMESTAMP 
               WHERE id = ?`;
  
  db.run(sql, [address_line1, address_line2, city, state, pin_code, is_primary, req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Address not found' });
      return;
    }
    res.json({ message: 'Address updated successfully' });
  });
});

// Delete address
router.delete('/:id', (req, res) => {
  const sql = 'DELETE FROM addresses WHERE id = ?';
  
  db.run(sql, [req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Address not found' });
      return;
    }
    res.json({ message: 'Address deleted successfully' });
  });
});

// Search addresses by city, state, or pin code
router.get('/search', (req, res) => {
  const { city, state, pin_code } = req.query;
  let sql = `
    SELECT a.*, c.first_name, c.last_name 
    FROM addresses a 
    JOIN customers c ON a.customer_id = c.id 
    WHERE 1=1
  `;
  let params = [];

  if (city) {
    sql += ' AND a.city LIKE ?';
    params.push(`%${city}%`);
  }
  if (state) {
    sql += ' AND a.state LIKE ?';
    params.push(`%${state}%`);
  }
  if (pin_code) {
    sql += ' AND a.pin_code LIKE ?';
    params.push(`%${pin_code}%`);
  }

  sql += ' ORDER BY a.city, a.state, a.pin_code';

  db.all(sql, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ addresses: rows });
  });
});

module.exports = router;