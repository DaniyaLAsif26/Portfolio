# Block World Portfolio

Freelance portfolio with a calm, block-world look. Same layout as the Diagnostic-2 project: a `Client/` app now, a `Server/` (Express) later.

```
cd Client
npm install
npm run dev
```

## Client/src

| Folder | What lives there |
|---|---|
| `routes/router.jsx` | All routes: `/`, `/projects/:slug`, `/hire` |
| `layouts/` | `RootLayout` (outlet + scroll restoration) |
| `components/<Feature>/` | One folder per page or feature: `Home`, `CaseStudy`, `Hire`, `Forms`, `Navbar`, `Footer` |
| `components/Common/` | Shared pieces: `PixelButton`, `SectionHeading`, `Screenshot`, `SkillIcon`, `SectionAccents` |
| `constants/` | Site content: profile, skills, projects, experience, services, tiers. Anything in `[brackets]` is a placeholder. |
| `api/` | Axios instance (`VITE_BACKEND_URL`) and `sendEnquiry` |
| `schemas/` | Zod schema for the contact form |
| `utils/` | Small helpers |

Skill icons are in `Client/public/icons` (Devicon, MIT; `restapi.svg` is custom).

The contact form posts to `${VITE_BACKEND_URL}/api/contact` (default `http://localhost:5000`) and shows an error toast until the backend exists. Copy `Client/.env.example` to `Client/.env` to change the URL.
