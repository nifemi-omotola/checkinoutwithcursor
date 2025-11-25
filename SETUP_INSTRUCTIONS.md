# Setup Instructions - Step by Step

## Prerequisites Check

First, make sure you have Node.js installed:

```bash
node --version
npm --version
```

If you see version numbers (like `v18.0.0`), you're good! If not, install Node.js:

**Download Node.js:** https://nodejs.org/ (Download the LTS version)

After installing, restart your terminal and verify again.

---

## Installation Steps

### Step 1: Navigate to Project Directory

Open your terminal and go to the project folder:

```bash
cd /Users/okuboyejonifemi/checkinoutproject
```

### Step 2: Install All Dependencies

Run this command to install everything needed:

```bash
npm run install-all
```

This will:
- Install backend dependencies (Express, SQLite, etc.)
- Install frontend dependencies (React, Vite, etc.)

**This may take 2-5 minutes** - be patient!

### Step 3: Start the Application

Once installation is complete, start the app:

```bash
npm run dev
```

You should see output like:
```
[0] Server running on port 5000
[1] VITE v5.x.x  ready in xxx ms
[1] ➜  Local:   http://localhost:3000/
```

### Step 4: Open in Browser

Open your web browser and go to:

**http://localhost:3000**

### Step 5: Login

Use these credentials:
- **Username:** `admin`
- **Password:** `admin123`

---

## Troubleshooting

### "command not found: node"
- Install Node.js from https://nodejs.org/
- Restart your terminal after installation

### "npm: command not found"
- Node.js installation includes npm. Reinstall Node.js if needed.

### Port already in use
If you see "port 5000 already in use" or "port 3000 already in use":
- Close other applications using those ports
- Or change the ports in `server/index.js` (line 8) and `client/vite.config.js` (line 7)

### Installation errors
If `npm run install-all` fails:
```bash
# Try installing separately:
npm install
cd client
npm install
cd ..
```

### Database errors
If you see database errors on first run, that's normal - the database will be created automatically.

---

## Running the App (After First Setup)

Once everything is installed, you only need:

```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

---

## Stopping the App

Press `Ctrl + C` in the terminal to stop the server.

---

## Need Help?

1. Make sure Node.js is installed: `node --version`
2. Make sure you're in the project directory
3. Try deleting `node_modules` folders and running `npm run install-all` again
4. Check the full README.md for more details

