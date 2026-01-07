# TunnelTweak Landing Page

A sleek, dark-themed landing page for TunnelTweak VPN, built with Next.js 14, Tailwind CSS, and Framer Motion.

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📦 Project Structure

- `src/app/page.tsx`: Main entry point (HomePage)
- `src/components/`: Reusable UI components
  - `Navbar.tsx`: Navigation bar with scroll effect
  - `Hero.tsx`: Main hero section with animations
  - `Features.tsx`: Feature grid
  - `Footer.tsx`: Links and copyright
- `src/app/globals.css`: Global styles and theme variables

## 🌐 Deployment to Vercel

This project is optimized for deployment on Vercel.

1.  **Push to GitHub**:
    Initialize a git repo and push this folder to GitHub.
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    # Add your remote origin
    # git remote add origin https://github.com/yourusername/tunneltweak-web.git
    # git push -u origin main
    ```

2.  **Deploy**:
    - Go to [Vercel Dashboard](https://vercel.com/dashboard)
    - Click **"Add New..."** -> **"Project"**
    - Import your GitHub repository
    - Framework Preset: **Next.js** (detected automatically)
    - Click **Deploy**

That's it! Your site will be live in seconds.
