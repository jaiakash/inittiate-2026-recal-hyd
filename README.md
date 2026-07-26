# RECAL Hyderabad — Official Website

Official website for the **RECAL Hyderabad chapter** (Regional Engineering College & NIT Trichy Alumni Association in Hyderabad).

## Project Structure

```
.
├── index.html        # Main HTML structure
├── styles.css        # Vanilla CSS design system & responsive layout
├── app.js            # Interactive logic & mobile menu navigation
├── data.js           # Data store (Alumni Spotlights, Events)
├── .gitignore        # Git ignore rules
└── .github/
    └── workflows/
        └── deploy.yml # Automated GitHub Pages deployment workflow
```

## How to Host on GitHub Pages

### Option 1: Automatic via GitHub Actions (Recommended)

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for RECAL Hyderabad website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```
2. Go to your Repository Settings on GitHub:
   - Go to **Settings** $\rightarrow$ **Pages**
   - Under **Build and deployment** $\rightarrow$ **Source**, select **GitHub Actions**
3. The site will automatically deploy whenever you push changes to `main`!

### Option 2: Direct GitHub Pages Source

1. Go to **Settings** $\rightarrow$ **Pages** in your repository.
2. Under **Source**, select **Deploy from a branch**.
3. Choose `main` branch and `/ (root)` folder, then click **Save**.

---

## Local Development

To run locally without a build tool:
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080` in your web browser.
