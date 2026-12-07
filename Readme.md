# Vinay Kumar - Developer Portfolio

Personal portfolio website of **Vinay Kumar**, a BCA graduate (2023-2026) focused on Python, machine learning and Generative AI. It showcases my projects, skills, experience, education and certifications in a fast, animated single-page site.

**Live demo:** [vinay-kumar-gen-ai-llm-portfolio.ai.studio](https://vinay-kumar-gen-ai-llm-portfolio.ai.studio/)

## Features

- Responsive single-page layout with a sticky navigation bar
- Hero section with a short introduction
- Animated metrics ticker
- Featured projects with detail modals
- Skills matrix grouped by area
- Work experience and education timeline
- Certifications gallery
- Endorsements section
- Contact section with toast notifications
- Smooth animations and mouse-motion effects
- All content kept in one data file, so updates do not touch the components

## Tech stack

| Area | Tools |
|------|-------|
| Framework | React 19, TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS 4 |
| Animation | Motion |
| Icons | Lucide React |
| Server and config | Express, dotenv |
| AI SDK | Google Gen AI SDK (`@google/genai`) |

## Project structure

```
.
├── public/
│   └── assets/              Images and static files
├── src/
│   ├── components/          UI sections (Hero, FeaturedProjects, SkillsMatrix, ...)
│   │   └── Modals/          Project detail modals
│   ├── data/
│   │   └── portfolioData.ts All portfolio content in one place
│   ├── App.tsx              Page layout
│   ├── main.tsx             App entry point
│   ├── index.css            Global styles and Tailwind setup
│   └── types.ts             Shared TypeScript types
├── .env.example             Environment variable template
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
git clone https://github.com/vinay9536kumar-png/Protfolio-wedsite.git
cd Protfolio-wedsite
npm install
```

### Environment variables

Copy the template and fill in your values:

```bash
cp .env.example .env
```

| Variable | Purpose |
|----------|---------|
| `GEMINI_API_KEY` | Key for the Gemini API, needed only for features that call it |
| `APP_URL` | URL where the app is hosted |

Never commit your real `.env` file.

### Run locally

```bash
npm run dev
```

The site opens at `http://localhost:3000`.

## Available scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Type-check the project with TypeScript |
| `npm run clean` | Remove build output |

## Customise the content

Open `src/data/portfolioData.ts` and edit your details: introduction, projects, skills, experience, education, certifications and contact links. Replace images in `public/assets/` to change visuals.

## Deployment

The site builds to static files, so it works on Vercel, Netlify or GitHub Pages.

1. Run `npm run build`.
2. Deploy the `dist/` folder, or connect the repository to your hosting provider.
3. Add the environment variables in the provider's settings if you use them.

## Author

**Vinay Kumar**

- GitHub: [@vinay9536kumar-png](https://github.com/vinay9536kumar-png)

Open to fresher Gen AI and Python developer roles.

## License

Add a license of your choice, for example MIT, or remove this section.
