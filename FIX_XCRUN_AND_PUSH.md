# Fix xcrun Error and Push to GitHub

## The Problem
You're seeing: `xcrun: error: invalid active developer path`

This means Xcode Command Line Tools need to be installed/updated.

## Solution 1: Install Xcode Command Line Tools (Recommended)

Run this command in your terminal:

```bash
xcode-select --install
```

A popup will appear asking you to install. Click "Install" and wait for it to complete (may take 10-15 minutes).

**After installation, restart your terminal**, then run:

```bash
cd /Users/okuboyejonifemi/checkinoutproject
git init
git add .
git commit -m "Initial commit: Child Check-In/Out System"
git remote add origin https://github.com/nifemi-omotola/checkinoutwithcursor.git
git branch -M main
git push -u origin main
```

## Solution 2: Use GitHub Desktop (Easier Alternative)

If you prefer a GUI:

1. **Download GitHub Desktop**: https://desktop.github.com/
2. **Install and sign in** with your GitHub account
3. **Add the repository**:
   - File → Add Local Repository
   - Browse to: `/Users/okuboyejonifemi/checkinoutproject`
   - Click "Add Repository"
4. **Commit and Push**:
   - Write commit message: "Initial commit: Child Check-In/Out System"
   - Click "Commit to main"
   - Click "Publish branch" (or "Push origin" if already published)

## Solution 3: Manual Upload via GitHub Web

If git still doesn't work:

1. Go to: https://github.com/nifemi-omotola/checkinoutwithcursor
2. Click "uploading an existing file"
3. Drag and drop all files from your project folder
4. **EXCEPT**: Don't upload:
   - `node_modules/` folders
   - `server/checkinout.db`
   - `.DS_Store` files
5. Add commit message and click "Commit changes"

## Verify Installation

After installing Xcode Command Line Tools, verify:

```bash
xcode-select -p
```

Should show: `/Library/Developer/CommandLineTools` or `/Applications/Xcode.app/Contents/Developer`

## Quick Fix Command

If the installer doesn't pop up, try:

```bash
sudo xcode-select --reset
xcode-select --install
```

Then restart terminal and try git commands again.

