# Child Check-In/Out System

A simple, user-friendly web application for managing child check-ins and check-outs at events. Designed with accessibility in mind for non-technical users and older adults.

## Features

- ✅ **Check-In**: Register children with guardian information
- ✅ **Check-Out**: Secure verification process for authorized pick-up
- ✅ **Real-Time Dashboard**: View all children and their current status
- ✅ **Search Functionality**: Quickly find children by name or guardian
- ✅ **Admin Panel**: Export data and clear records after events
- ✅ **Simple Authentication**: Staff and admin login system
- ✅ **Large, Accessible UI**: High-contrast buttons and text for easy use

## Tech Stack

- **Backend**: Node.js + Express + SQLite
- **Frontend**: React + Vite
- **Database**: SQLite (no server setup required)

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

To verify you have them installed, run:
```bash
node --version
npm --version
```

## Installation & Setup

### Step 1: Install Dependencies

From the project root directory, run:

```bash
npm run install-all
```

This will install dependencies for both the backend server and the frontend client.

**Alternative (manual installation):**
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### Step 2: Start the Application

You have two options:

#### Option A: Run Both Server and Client Together (Recommended)

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend client on `http://localhost:3000`

#### Option B: Run Separately

**Terminal 1 - Start Backend:**
```bash
npm run server
```

**Terminal 2 - Start Frontend:**
```bash
npm run client
```

### Step 3: Access the Application

1. Open your web browser
2. Navigate to: `http://localhost:3000`
3. You'll see the login screen

## Default Login Credentials

The system comes with two default accounts:

**Admin Account:**
- Username: `admin`
- Password: `admin123`

**Staff Account:**
- Username: `staff`
- Password: `admin123`

> **Security Note**: Change these passwords in production! You can modify them in `server/database.js` or add a password change feature.

## How to Use

### For Staff Members

1. **Login**: Use your staff credentials
2. **Check In a Child**:
   - Click "Check In Child" in the navigation
   - Fill in the child's information (name, age, guardian details)
   - Optionally add authorized pick-up persons
   - Click "Check In Child"
3. **Check Out a Child**:
   - Click "Check Out Child"
   - Search for the child by name
   - Select the child from the list
   - Verify the guardian's name
   - Click "Check Out Child"
4. **View Dashboard**:
   - Click "Dashboard" to see all children and their status
   - The dashboard auto-refreshes every 5 seconds
   - Use the search bar to find specific children

### For Administrators

All staff features plus:

1. **Export Data**:
   - Go to "Admin Panel"
   - Click "Export Data" to generate a CSV file
   - Download the CSV for record keeping
2. **Clear All Data**:
   - Go to "Admin Panel"
   - Click "Clear All Data" to delete all records
   - **Warning**: This action cannot be undone!

## Project Structure

```
checkinoutproject/
├── server/                 # Backend code
│   ├── index.js           # Main server file
│   ├── database.js         # Database setup and connection
│   └── routes/             # API routes
│       ├── auth.js         # Authentication routes
│       ├── children.js     # Check-in/out routes
│       └── admin.js        # Admin routes
├── client/                 # Frontend code
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Login.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── CheckIn.jsx
│   │   │   ├── CheckOut.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── AdminPanel.jsx
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   └── package.json
├── package.json            # Root package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login user

### Children
- `GET /api/children` - Get all children
- `POST /api/children/checkin` - Check in a child
- `POST /api/children/checkout` - Check out a child
- `GET /api/children/search?query=...` - Search children

### Admin
- `GET /api/admin/stats` - Get statistics
- `GET /api/admin/export` - Export data as CSV
- `DELETE /api/admin/clear-all` - Clear all data

## Database

The application uses SQLite, which creates a file called `checkinout.db` in the `server/` directory automatically on first run.

**Tables:**
- `users` - Staff and admin accounts
- `children` - Child check-in/out records

## Troubleshooting

### Port Already in Use

If you get an error that port 5000 or 3000 is already in use:

1. **Change backend port**: Edit `server/index.js` and change `PORT` variable
2. **Change frontend port**: Edit `client/vite.config.js` and change the `port` in server config

### Database Errors

If you encounter database errors:
- Delete `server/checkinout.db` and restart the server (this will recreate the database)
- Make sure you have write permissions in the `server/` directory

### Dependencies Not Installing

If `npm install` fails:
- Make sure you have Node.js 14+ installed
- Try deleting `node_modules` folders and `package-lock.json` files, then run `npm install` again
- On some systems, you may need to install SQLite separately

## Production Deployment

For production use:

1. **Build the frontend**:
   ```bash
   npm run build
   ```

2. **Set environment variables**:
   - Create a `.env` file in the root
   - Set `NODE_ENV=production`
   - Set `PORT=5000` (or your desired port)

3. **Start the server**:
   ```bash
   npm run server
   ```

4. **Change default passwords** before going live!

## Security Notes

- ⚠️ Change default passwords before production use
- ⚠️ Consider adding HTTPS for production
- ⚠️ The current authentication is basic - consider adding JWT tokens for production
- ⚠️ Data is stored locally in SQLite - ensure proper backups if needed

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the code comments in the source files
3. Check that all dependencies are installed correctly

## License

This project is provided as-is for event management use.

---

**Happy Event Managing! 🎉**

