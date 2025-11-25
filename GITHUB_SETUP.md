# Push to GitHub - Step by Step Guide

## Step 1: Initialize Git Repository

If git is not initialized, run:

```bash
git init
```

## Step 2: Add All Files

Add all project files to git:

```bash
git add .
```

This will add all files except those in `.gitignore` (like `node_modules/`, database files, etc.)

## Step 3: Create Initial Commit

```bash
git commit -m "Initial commit: Child Check-In/Out System"
```

## Step 4: Create GitHub Repository

1. Go to https://github.com
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Fill in:
   - **Repository name**: `checkinoutproject` (or any name you prefer)
   - **Description**: "Simple Event Child Check-In & Check-Out System"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 5: Connect Local Repository to GitHub

After creating the repo, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/checkinoutproject.git
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 6: Push to GitHub

```bash
git branch -M main
git push -u origin main
```

You'll be prompted for your GitHub username and password (or personal access token).

---

## Alternative: Using SSH (Recommended)

If you have SSH keys set up with GitHub:

```bash
git remote add origin git@github.com:YOUR_USERNAME/checkinoutproject.git
git branch -M main
git push -u origin main
```

---

## Troubleshooting

### If you get "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/checkinoutproject.git
```

### If you need to authenticate
- Use a **Personal Access Token** instead of password
- Create one at: https://github.com/settings/tokens
- Select scopes: `repo` (full control)

### If you get "xcrun" errors
This is a macOS Xcode Command Line Tools issue. Run:
```bash
xcode-select --install
```

---

## Future Updates

After making changes, push updates with:

```bash
git add .
git commit -m "Your commit message"
git push
```

