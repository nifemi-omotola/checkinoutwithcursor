# Quick Guide: Push to GitHub

## ⚠️ First: Fix Xcode Command Line Tools (if needed)

If you see "xcrun" errors, run this first:

```bash
xcode-select --install
```

Then restart your terminal and try again.

---

## Step-by-Step Instructions

### Step 1: Initialize Git (if not done)

```bash
git init
```

### Step 2: Add All Files

```bash
git add .
```

### Step 3: Make Your First Commit

```bash
git commit -m "Initial commit: Child Check-In/Out System"
```

### Step 4: Create Repository on GitHub

1. Go to **https://github.com/new**
2. Repository name: `checkinoutproject` (or your preferred name)
3. Description: "Simple Event Child Check-In & Check-Out System"
4. Choose **Public** or **Private**
5. **DO NOT** check "Add a README file" (we already have one)
6. Click **"Create repository"**

### Step 5: Connect and Push

After creating the repo, GitHub shows you commands. Use these:

```bash
# Add GitHub as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/checkinoutproject.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

**Note:** You'll need to authenticate. Use:
- Your GitHub username
- A **Personal Access Token** (not your password)
  - Create one at: https://github.com/settings/tokens
  - Click "Generate new token (classic)"
  - Select scope: `repo`
  - Copy the token and use it as your password

---

## All Commands in One Block

Copy and paste these (replace YOUR_USERNAME):

```bash
git init
git add .
git commit -m "Initial commit: Child Check-In/Out System"
git remote add origin https://github.com/YOUR_USERNAME/checkinoutproject.git
git branch -M main
git push -u origin main
```

---

## What Gets Pushed?

✅ **Included:**
- All source code
- Configuration files
- README and documentation

❌ **Excluded** (via .gitignore):
- `node_modules/` folders
- Database file (`checkinout.db`)
- Environment files (`.env`)
- Build files (`client/dist/`)

---

## Future Updates

When you make changes:

```bash
git add .
git commit -m "Description of your changes"
git push
```

