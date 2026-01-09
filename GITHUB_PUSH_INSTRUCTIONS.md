# How to Push to GitHub

Since the GitHub CLI (`gh`) is not installed, you'll need to create the repository on GitHub.com and then push your local code.

## Step 1: Create Repo
1. Go to [https://github.com/new](https://github.com/new).
2. Name your repository (e.g., `digital-essence-forge`).
3. Make it **Public** or **Private**.
4. **Do not** initialize with README, .gitignore, or License (we already have these).
5. Click **Create repository**.

## Step 2: Push Code
Copy the commands below and run them in your terminal (paste them one by one or all together):

```bash
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<REPO_NAME>.git
git push -u origin main
```

*> Replace `<YOUR_USERNAME>` and `<REPO_NAME>` with your actual GitHub username and repository name.*
