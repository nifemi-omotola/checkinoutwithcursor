const express = require('express');
const db = require('../database');

const router = express.Router();

// Delete all children data (end of event)
router.delete('/clear-all', (req, res) => {
  const database = db.getDb();
  database.run('DELETE FROM children', [], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json({ message: 'All data cleared successfully' });
  });
});

// Get statistics
router.get('/stats', (req, res) => {
  const database = db.getDb();
  
  database.all(
    `SELECT 
      COUNT(*) as total,
      SUM(CASE WHEN status = 'checked_in' THEN 1 ELSE 0 END) as checked_in,
      SUM(CASE WHEN status = 'checked_out' THEN 1 ELSE 0 END) as checked_out
     FROM children`,
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(rows[0] || { total: 0, checked_in: 0, checked_out: 0 });
    }
  );
});

// Export data as CSV format
router.get('/export', (req, res) => {
  const database = db.getDb();
  database.all(
    'SELECT * FROM children ORDER BY check_in_time DESC',
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      
      // Convert to CSV format
      if (rows.length === 0) {
        return res.json({ csv: 'No data available' });
      }

      const headers = Object.keys(rows[0]).join(',');
      const csvRows = rows.map(row => 
        Object.values(row).map(val => 
          typeof val === 'string' && val.includes(',') ? `"${val}"` : val
        ).join(',')
      );
      
      const csv = [headers, ...csvRows].join('\n');
      res.json({ csv });
    }
  );
});

module.exports = router;

