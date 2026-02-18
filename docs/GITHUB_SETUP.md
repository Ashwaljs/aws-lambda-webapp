# 🐙 GitHub Setup Guide

Complete instructions for uploading this project to GitHub.

---

## Option A: Using Git Command Line (Recommended)

### 1. Install Git
- **Windows:** Download from https://git-scm.com/download/win
- **Mac:** Run `xcode-select --install` in Terminal
- **Linux:** `sudo apt install git`

### 2. Create a GitHub Account
Sign up at https://github.com if you don't have one.

### 3. Create a New Repository on GitHub
1. Go to https://github.com/new
2. Repository name: `aws-lambda-webapp`
3. Description: `Serverless web application with AWS Lambda, API Gateway, DynamoDB, S3`
4. Set to **Public** (or Private)
5. ❌ Do NOT check "Add README" (we already have one)
6. Click **Create repository**

### 4. Push Your Code

Open a terminal/command prompt in the project folder and run:

```bash
# Initialize git repo
git init

# Add all files
git add .

# First commit
git commit -m "🚀 Initial commit - AWS Lambda Serverless Web App"

# Link to your GitHub repo (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/aws-lambda-webapp.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 5. Verify
Go to `https://github.com/YOUR_USERNAME/aws-lambda-webapp` — your files should be there!

---

## Option B: GitHub Desktop (No Terminal Needed)

1. Download GitHub Desktop: https://desktop.github.com
2. Sign in with your GitHub account
3. **File** → **Add Local Repository** → select your project folder
4. Click **Publish repository**
5. Name it `aws-lambda-webapp` → Click **Publish Repository**

---

## Option C: Upload via GitHub Website (Simplest)

1. Create a new repo at https://github.com/new
2. Click **uploading an existing file**
3. Drag and drop all project files/folders
4. Click **Commit changes**

> ⚠️ Note: GitHub's web uploader doesn't support nested folders well.
> Use Option A or B for the best result.

---

## After Uploading

### Add Topics/Tags to your repo:
1. Go to your repo page
2. Click ⚙️ next to "About"
3. Add topics: `aws`, `lambda`, `serverless`, `python`, `dynamodb`, `api-gateway`

### Enable GitHub Actions:
- Your CI workflow (`.github/workflows/validate.yml`) will run automatically on every push
- Check results under the **Actions** tab

### Add a Description:
- "Production-ready serverless web application built with AWS Lambda, API Gateway, DynamoDB, and S3"

---

## Keeping Your Code Updated

```bash
# After making changes:
git add .
git commit -m "✨ Your change description here"
git push
```

### Useful Git Commands

```bash
git status          # See what files changed
git log --oneline   # View commit history
git diff            # See exact changes
git pull            # Get latest changes from GitHub
```

---

## ⚠️ Important: Never Commit Secrets

Your `config.js` uses a placeholder URL — that's safe to commit.

**NEVER commit:**
- Real AWS API Gateway URLs (after setup)
- AWS Access Keys
- `.env` files with credentials

The `.gitignore` file already protects most of these.

---

## 🌟 Make Your Repo Stand Out

Add these badges to the top of README.md:

```markdown
![Stars](https://img.shields.io/github/stars/YOUR_USERNAME/aws-lambda-webapp?style=social)
![Forks](https://img.shields.io/github/forks/YOUR_USERNAME/aws-lambda-webapp?style=social)
```
