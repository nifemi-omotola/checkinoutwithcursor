const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_PATH = path.join(__dirname, 'checkinout.db');

let db;

const init = () => {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) {
        console.error('Error opening database:', err);
        reject(err);
        return;
      }
      console.log('Connected to SQLite database');
      createTables().then(resolve).catch(reject);
    });
  });
};

const createTables = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Users table (staff/admins)
      db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'staff',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Children table
      db.run(`CREATE TABLE IF NOT EXISTS children (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER,
        guardian_name TEXT NOT NULL,
        guardian_contact TEXT NOT NULL,
        authorized_pickup TEXT,
        check_in_time DATETIME,
        check_out_time DATETIME,
        status TEXT DEFAULT 'checked_out',
        event_code TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Create default admin user
      const defaultPassword = bcrypt.hashSync('admin123', 10);
      db.run(`INSERT OR IGNORE INTO users (username, password, role) 
              VALUES ('admin', ?, 'admin')`, [defaultPassword], (err) => {
        if (err) {
          console.error('Error creating default admin:', err);
        } else {
          console.log('Default admin created: username=admin, password=admin123');
        }
      });

      db.run(`INSERT OR IGNORE INTO users (username, password, role) 
              VALUES ('staff', ?, 'staff')`, [defaultPassword], (err) => {
        if (err) {
          console.error('Error creating default staff:', err);
        } else {
          console.log('Default staff created: username=staff, password=admin123');
        }
      });

      resolve();
    });
  });
};

const getDb = () => db;

const close = () => {
  if (db) {
    db.close((err) => {
      if (err) {
        console.error('Error closing database:', err);
      } else {
        console.log('Database connection closed');
      }
    });
  }
};

module.exports = {
  init,
  getDb,
  close
};

