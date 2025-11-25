const express = require('express');
const db = require('../database');

const router = express.Router();

// Get all children
router.get('/', (req, res) => {
  const database = db.getDb();
  database.all(
    'SELECT * FROM children ORDER BY check_in_time DESC',
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(rows);
    }
  );
});

// Check in a child
router.post('/checkin', (req, res) => {
  const { name, age, guardianName, guardianContact, authorizedPickup, eventCode } = req.body;

  if (!name || !guardianName || !guardianContact) {
    return res.status(400).json({ error: 'Name, guardian name, and contact are required' });
  }

  const database = db.getDb();
  const checkInTime = new Date().toISOString();

  database.run(
    `INSERT INTO children (name, age, guardian_name, guardian_contact, authorized_pickup, check_in_time, status, event_code)
     VALUES (?, ?, ?, ?, ?, ?, 'checked_in', ?)`,
    [name, age || null, guardianName, guardianContact, authorizedPickup || null, checkInTime, eventCode || null],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json({ 
        id: this.lastID, 
        message: 'Child checked in successfully',
        checkInTime 
      });
    }
  );
});

// Check out a child
router.post('/checkout', (req, res) => {
  const { childId, guardianName, verificationCode } = req.body;

  if (!childId) {
    return res.status(400).json({ error: 'Child ID is required' });
  }

  const database = db.getDb();
  
  // First, get the child's information
  database.get(
    'SELECT * FROM children WHERE id = ?',
    [childId],
    (err, child) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      if (!child) {
        return res.status(404).json({ error: 'Child not found' });
      }

      if (child.status === 'checked_out') {
        return res.status(400).json({ error: 'Child is already checked out' });
      }

      // Verify guardian name if provided
      if (guardianName && child.guardian_name.toLowerCase() !== guardianName.toLowerCase()) {
        // Check if it's in authorized pickup list
        const authorizedList = child.authorized_pickup ? child.authorized_pickup.split(',').map(n => n.trim().toLowerCase()) : [];
        if (!authorizedList.includes(guardianName.toLowerCase())) {
          return res.status(403).json({ error: 'Unauthorized pickup person' });
        }
      }

      // Update child status
      const checkOutTime = new Date().toISOString();
      database.run(
        'UPDATE children SET check_out_time = ?, status = ? WHERE id = ?',
        [checkOutTime, 'checked_out', childId],
        (err) => {
          if (err) {
            return res.status(500).json({ error: 'Database error' });
          }
          res.json({ 
            message: 'Child checked out successfully',
            checkOutTime 
          });
        }
      );
    }
  );
});

// Search children
router.get('/search', (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({ error: 'Search query required' });
  }

  const database = db.getDb();
  database.all(
    `SELECT * FROM children 
     WHERE name LIKE ? OR guardian_name LIKE ? 
     ORDER BY check_in_time DESC`,
    [`%${query}%`, `%${query}%`],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(rows);
    }
  );
});

module.exports = router;

