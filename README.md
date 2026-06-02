# CYBERCORE 2077 - Futuristic Cyborg Landing Page

CYBERCORE 2077 is a premium, high-fidelity, responsive landing page featuring a dark cyberpunk cyborg theme. Engineered with **React**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**, it delivers an award-winning interface experience reminiscent of advanced Iron Man HUD systems and sci-fi command portals.

## 🚀 Key Features

*   **Futuristic System Loader**: Interactive boot sequence displaying simulated neural network calibrations and loading metrics with smooth exit animations.
*   **Neural Particle Network Background**: High-performance HTML5 `<canvas>` rendering floating neon-cyan and neon-purple nodes that interconnect dynamically and repel on mouse proximity.
*   **Custom Spring-Damped Cursor**: Neon trailing ring that tracks mouse coords with spring physics and expands/morphs when hovering over interactive elements.
*   **Glitch & HUD Overlays**: Custom scanline overlays, glowing text utilities, and corner tech brackets that create an immersive cyberpunk atmosphere.
*   **Interactive Chronological Timeline**: Clicking chronological nodes (2026 → 2077) shifts the active tech logs panel with fluid slide transitions.
*   **3D Showcase Parallax**: Interactive capability cards (AI Systems, Robotics, Neural Networks, Augmented Humans) that tilt dynamically based on the user's cursor position.
*   **Secure Contact Portal**: Cybernetic input terminals with validation and a simulated encrypted transmission loading state.
*   **Fully Responsive Layout**: Hand-crafted glassmorphism grid and navbar matching desktop, tablet, and mobile displays.

---

## 🛠️ Technology Stack

*   **Core**: [React 19](https://react.dev/) + [Vite 8](https://vite.dev/) (Client Environment)
*   **Styles**: [Tailwind CSS v4](https://tailwindcss.com/) (using the official `@tailwindcss/vite` compiler plugin)
*   **Animations**: [Framer Motion 12](https://www.framer.com/motion/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Fonts**: loaded via Google Fonts (`Orbitron`, `Inter`, and `Share Tech Mono`)

---

## 📁 Directory Structure

```text
E:/IIT BOMBAY/
├── public/
│   ├── favicon.svg
│   └── cyborg_hero.png       # Generated Cyborg Visual Asset
├── src/
│   ├── assets/               # Local Vite templates
│   ├── components/           # Component-based modular architecture
│   │   ├── CustomCursor.jsx  # Spring-damped custom cursor trailing ring
│   │   ├── Loader.jsx        # Booting terminal sequence loading page
│   │   ├── Navbar.jsx        # Glassmorphic responsive menu with status HUD
│   │   ├── Hero.jsx          # Taglines, CTAs, cyborg graphic, HUD stats
│   │   ├── About.jsx         # Section detailing cybernetic evolution
│   │   ├── Features.jsx      # 6 neon features cards grid
│   │   ├── Stats.jsx         # Animated counter statistics (IntersectionObserver)
│   │   ├── Timeline.jsx      # Interactive chronological timeline console
│   │   ├── Showcase.jsx      # 3D interactive tilt cards grid
│   │   ├── Testimonials.jsx  # Fictional slideshow logs
│   │   ├── JoinEvolution.jsx # Secure contact console with validation
│   │   ├── Footer.jsx        # Branding, links, and system diagnostic logs
│   │   └── ParticleBackground.jsx # Canvas particle neural network
│   ├── App.css               # Clean styling helper
│   ├── App.jsx               # Page layout and state assembler
│   ├── index.css             # Tailwind v4 configuration, font imports & HUD utilities
│   └── main.jsx              # React Entry Point
├── index.html                # Document template with SEO meta tags & Open Graph titles
├── vite.config.js            # Vite configuration with Tailwind CSS v4 compiler plugin
└── package.json              # Project manifests & dependencies
```

---

## 💻 Local Development

### 1. Install Dependencies
Run the command below in the project root directory:
```bash
npm install
```

### 2. Run Dev Server
Launch Vite's hot-reloading development server:
```bash
npm run dev
```

### 3. Build for Production
Bundle and optimize all styles, scripts, and media for production:
```bash
npm run build
```

---

## ☁️ Vercel Deployment Instructions

This project is fully ready for deployment on **Vercel** with a zero-configuration setup:

### Option A: Deployment via Vercel CLI
If you have Vercel CLI installed globally, run:
```bash
npx vercel
```
Follow the interactive prompts to link and deploy your project.

### Option B: Deploying via Git (Vercel Dashboard)
1. Push this codebase to a git repository (GitHub, GitLab, or Bitbucket).
2. Go to the [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New** → **Project**.
3. Import your repository.
4. Vercel will automatically detect **Vite** as the framework preset and configure the following settings:
    *   **Build Command**: `npm run build`
    *   **Output Directory**: `dist`
    *   **Install Command**: `npm install`
5. Click **Deploy**. Your site will be live on a secure `.vercel.app` subdomain in under a minute!
