# Ashkin Fino R — Portfolio

A responsive, futuristic personal portfolio showcasing my professional experience, technical skills, selected projects, education, and contact channels.

**Live-ready frontend:** React + Vite  
**Hosting workflow:** AWS S3 + CloudFront  
**Current development branch:** `v1.1-enhancements`

## Overview

The portfolio presents my work as a Software Developer focused on backend engineering, Python-based integrations, cloud solutions, and scientific data platforms.

### Website sections

- **Home** — Introduction, professional focus, social links, and resume download.
- **About** — Professional summary and focus areas: backend engineering, cloud integrations, and data engineering.
- **Experience** — Career timeline at Zifo R&D Solutions, with independently expandable role cards. Multiple cards can stay expanded at once, and each card sizes to its visible content.
- **Skills** — Grouped technical skills across languages, backend development, AWS, databases, AI/tools, and frontend development.
- **Projects** — Completed projects with highlights, technology stacks, and source links, plus a clearly labelled planned project.
- **Education** — B.E. Mechanical Engineering, Higher Secondary, and SSLC.
- **Contact** — Email, phone, LinkedIn, GitHub, WhatsApp, copy-email action, and resume download.

### Design and experience

- Dark futuristic visual system with cyan and violet accents.
- Responsive layouts for desktop, tablet, and mobile.
- Glass-inspired surfaces, subtle ambient lighting, grid details, and motion effects.
- Scroll-aware navigation and mobile menu interactions.
- Accessible section navigation, keyboard handling, and reduced-motion support.
- Search/social sharing metadata and a custom SVG favicon.

## Featured projects

| Project | Description |
| --- | --- |
| [Relay Flow](https://github.com/Ashkin-Fino/RelayFlow) | Visual workflow orchestration with connected nodes, conditional branching, background execution, approvals, and durable run tracking. |
| [MCP File Integration Server](https://github.com/Ashkin-Fino/My-Mini-Projects/tree/main/MCPIntegration) | Python MCP server exposing filesystem tools and resources, including AI-assisted document summarization. |
| [Personal Portfolio Website](https://github.com/Ashkin-Fino/Ashkin-Profile-Website) | This responsive React application, hosted through AWS S3 and CloudFront with CI/CD. |
| Laboratory Data Quality & Lineage Platform | **Planned:** a concept for laboratory dataset validation, ingestion lineage, and searchable data-quality reports. It is not presented as a completed project. |

## Tech stack

- **Frontend:** React 19, JavaScript, React Router, CSS
- **Build tooling:** Vite 7, npm
- **Quality checks:** ESLint
- **Hosting / delivery:** AWS S3, CloudFront, GitHub Actions

## Getting started

### Prerequisites

- Node.js 22 (recommended)
- npm

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm run dev
```

Vite prints the local development URL in the terminal (usually `http://localhost:5173`).

### Run quality checks

```bash
npm run lint
npm run build
```

### Preview the production build

```bash
npm run preview
```

The production bundle is generated in the `dist/` directory.

## Repository structure

```text
.
├── .github/
│   └── workflows/
│       ├── deploy.yml       # AWS deployment on pushes to main
│       └── validate.yml     # Lint and build validation
├── public/
│   ├── resume.pdf           # Downloadable resume
│   └── figure.svg           # Site favicon
├── src/
│   ├── assets/              # Images and visual assets
│   ├── data/                # Experience, education, and contact content
│   ├── styles/              # Shared theme and motion styles
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── Home.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   ├── Skills.jsx
│   └── WorkExperience.jsx
├── index.html
└── package.json
```

## GitHub Actions

### Validation

`.github/workflows/validate.yml` runs on pushes to `v1.1-enhancements` and pull requests targeting `main`. It installs dependencies, runs ESLint, and builds the production bundle using Node.js 22.

### AWS deployment

`.github/workflows/deploy.yml` is configured to deploy on pushes to `main`. It builds the site, syncs `dist/` to the configured S3 bucket, and invalidates the CloudFront cache.

The deployment workflow expects these GitHub Actions secrets to be configured:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `CLOUDFRONT_DISTRIBUTION_ID`

**Note:** Feature development and validation on `v1.1-enhancements` do not trigger the production deployment workflow. Merge to `main` only when the changes are reviewed and ready to publish.

## Resume

The downloadable resume is served from `public/resume.pdf` and is available through the website's resume links.

## Author

**Ashkin Fino R**  
[GitHub](https://github.com/Ashkin-Fino) · [LinkedIn](https://linkedin.com/in/ashkin-fino-r)
