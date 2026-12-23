# Pathri Kanth P — AI & ML Developer Portfolio

Customized from the uploaded Pitch Black Swiss template.

## Features
- Dark glassmorphism responsive design
- Animated 3D orb using React Three Fiber / Three.js
- About, skills, projects, achievements and contact sections
- Downloadable resume at `/resume.pdf`
- Contact form opens the visitor's default email app with a prefilled message
- GitHub and LinkedIn profile links (replace with your own URLs)

## Before publishing
1. The uploaded resume did not contain a separate profile photo. Replace `public/images/profile-placeholder.svg` with your portrait named `profile-photo.jpg`.
2. In `app/page.tsx`, change `/images/profile-placeholder.svg` to `/images/profile-photo.jpg`.
3. Replace generic GitHub and LinkedIn URLs with your actual profile URLs.
4. Add repository/demo URLs to your project cards when available.
5. Check your resume for personal information before publishing it publicly.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build
```bash
npm run build
```

The contact form uses `mailto:`; it does not store messages on a server.
