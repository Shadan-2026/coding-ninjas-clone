<div align="center">

# 🥷 Coding Ninjas Clone — AI Career & Bootcamp Landing Platform

**Give your career an unfair AI advantage.**  
A dark-mode, interactive EdTech landing experience built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Lucide Icons**—featuring a smart course-finder hero, filterable bootcamp tracks, video testimonials, job board modal, and a live **Ninja Assistant** widget.

[![Live Site](https://img.shields.io/badge/Live_Demo-GitHub_Pages-fa7328?style=for-the-badge&logo=githubpages&logoColor=white)](https://shadan-2026.github.io/coding-ninjas-clone/)
[![React 19](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](#tech-stack)
[![Vite 8](https://img.shields.io/badge/Vite-8.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](#tech-stack)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](#tech-stack)

[🚀 Launch Live Demo](https://shadan-2026.github.io/coding-ninjas-clone/) · [🗺️ Interactive Flow](#-user-flow-inside-the-dojo) · [🎓 Course Tracks](#-course-catalog--tracks) · [⚡ Quick Start](#-local-development-setup) · [☁️ Deployment](#-deployment)

</div>

---

## ⚡ Welcome to the Dojo

This project recreates a full-featured Coding Ninjas web experience with responsive dark-mode styling (`#000000` / `#141417` surfaces + `#fa7328` Ninja Orange accents) and rich client-side interactivity:

- **🎯 Smart Course Recommender Hero:** Select your experience level + topic of interest, submit the form, and get matched with a tailored program (complete with loading transition and one-click webinar booking).
- **🤖 AI Tools Marquee:** Continuous marquee showcasing `Gemini`, `FastAPI`, `LLM`, `LangChain`, `Sage copilot`, `Node.js`, `ChatGPT`, and `CrewAI`.
- **📚 17 Curated Programs Across 2 Tracks:** Filter **13 Working Professional** programs and **4 College Student** programs by domain (`Data Analytics`, `Generative AI`, `Software Development`, `Data Science`, `Forward Deployed Engineering`, `Marketing & AI`, `DSA`).
- **🪟 Interactive Modals Everywhere:**
  - `CourseModal`: Highlights, curriculum modules, and callback/webinar handoff
  - `WebinarModal`: Instant free live counseling seat booking
  - `JobsModal`: Curated job board with one-click **Quick Apply** state
  - `VideoModal` & `LoginModal`: Testimonial / Build-with-AI playback & learner sign-in
- **💬 Floating Ninja Assistant Widget:** Always-on helper bubble in the bottom-right corner with quick replies and smooth scroll-to-courses jump.

---

## 🗺️ User Flow Inside the Dojo

```mermaid
flowchart LR
    H["🔥 Hero Course Finder<br/>Experience + Topic Form"] -->|"Smart Match"| CM["📘 CourseModal<br/>Highlights & Curriculum"]
    N["🧭 Navbar Track Dropdown"] -->|"Smooth Scroll + Filter"| EC["🎓 ExploreCourses<br/>13 Pro + 4 College Tracks"]
    EC -->|"Click Card"| CM
    CM -->|"Book Free Seat"| WM["📅 WebinarModal<br/>Live Counseling"]
    O["📈 OutcomesSection"] -->|"Explore Roles"| JM["💼 JobsModal<br/>Quick Apply Toggle"]
    B["🤖 BuildWithAI & Testimonials"] -->|"Play"| VM["🎬 VideoModal"]
    W["💬 Ninja Assistant Widget"] -->|"Explore Courses"| EC
```

---

## 🎓 Course Catalog & Tracks

<details>
<summary><b>💼 Working Professionals Track (13 Programs · 7 Filter Pills)</b></summary>

Filterable via `Popular`, `Data Analytics`, `Generative AI`, `Software Development`, `Data Science`, `Forward Deployed Engineering`, and `Marketing & AI`:

- **Data Analytics:** Coding Ninjas GenAI Job Bootcamp, IBM & Microsoft PL-300 Track, IITM Pravartak (IIT Madras) Certification
- **Generative AI & Multi-Agent Systems:** GenAI + Agentic Workflows & IIT-backed tracks
- **Software Development, Data Science, Forward Deployed Engineering & Marketing & AI**

</details>

<details>
<summary><b>🎓 College Students Track (4 Programs)</b></summary>

Focused tracks covering **Data Analytics**, **Software Development**, and **Data Structures and Algorithms (DSA)** with beginner-friendly timelines and placement prep.

</details>

<details>
<summary><b>🧩 Page Sections & Components Breakdown</b></summary>

| Component | Responsibility |
| :--- | :--- |
| `Navbar.jsx` | Sticky top bar, track dropdowns, and Login trigger |
| `HeroSection.jsx` | Gradient hero headline, AI tools marquee, and course-finder form |
| `ExploreCourses.jsx` | Dual-track (`Working Professionals` / `College Students`) filterable grid |
| `BuildWithAISection.jsx` | AI-first project showcase with video modal triggers |
| `NextGenLearningSection.jsx` | Interactive learning experience highlights |
| `OutcomesSection.jsx` | Placement metrics & trigger for `JobsModal` |
| `TestimonialsSection.jsx` | Learner stories with video playback triggers |
| `TenXClubSection.jsx` | 10X Club community & alumni network section |
| `TransformBanner.jsx` | Career transformation CTA banner |
| `NewsAndTrustSection.jsx` | Media coverage & partner trust strip |
| `Modals.jsx` | `CourseModal`, `LoginModal`, `VideoModal`, `JobsModal`, `WebinarModal`, `NinjaAssistantWidget` |
| `Footer.jsx` | Deep-linked footer actions opening matching course modals |

</details>

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React `19.3.1` + Vite `8.4.0` |
| **Styling** | Tailwind CSS `4.3.5` (`@tailwindcss/vite`) + `Mulish` & `JetBrains Mono` fonts |
| **Icons** | `lucide-react` `1.88.0` |
| **Linting** | `oxlint` `1.94.0` |
| **CI/CD** | GitHub Actions (`deploy.yml`) → GitHub Pages |

---

## ⚡ Local Development Setup

<details open>
<summary><b>🚀 Run locally in 3 commands</b></summary>

```bash
git clone https://github.com/Shadan-2026/coding-ninjas-clone.git
cd coding-ninjas-clone
npm install
npm run dev
```

</details>

<details>
<summary><b>🧰 Available NPM Scripts</b></summary>

| Command | Action |
| :--- | :--- |
| `npm run dev` | Start Vite dev server with Hot Module Replacement |
| `npm run build` | Bundle production assets into `dist/` (configured for `/coding-ninjas-clone/`) |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm run lint` | Run `oxlint` across the codebase |

</details>

---

## 📁 Project Structure

<details>
<summary><b>🌲 Click to expand folder tree</b></summary>

```text
coding-ninjas-clone/
├── .github/workflows/
│   └── deploy.yml                  # Auto-builds and deploys dist/ to GitHub Pages on main
├── public/
├── src/
│   ├── assets/                     # Static SVGs & hero media
│   ├── components/
│   │   ├── BrandLogo.jsx
│   │   ├── BuildWithAISection.jsx
│   │   ├── ExploreCourses.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Modals.jsx              # All modals + NinjaAssistantWidget
│   │   ├── Navbar.jsx
│   │   ├── NewsAndTrustSection.jsx
│   │   ├── NextGenLearningSection.jsx
│   │   ├── OutcomesSection.jsx
│   │   ├── TenXClubSection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   └── TransformBanner.jsx
│   ├── data/
│   │   └── codingNinjasData.js     # 17 courses, tracks, AI tools, jobs & copy data
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js                  # Sets base: '/coding-ninjas-clone/'
```

</details>

---

## ☁️ Deployment

This repository includes an automated GitHub Actions workflow at `.github/workflows/deploy.yml`:
1. Every push to **`main`** runs `npm ci` and `npm run build` on Node 22.
2. Vite builds with `base: '/coding-ninjas-clone/'` (`vite.config.js`).
3. GitHub Actions uploads `./dist` and deploys straight to **GitHub Pages**:  
   👉 **https://shadan-2026.github.io/coding-ninjas-clone/**
