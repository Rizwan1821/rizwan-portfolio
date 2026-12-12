# Rizwan Abdul | Portfolio

Hi, I'm Rizwan, a Computer Science engineering student specializing in Cyber Security. This repository contains the code for my personal portfolio website.

I created this portfolio to bring my projects, technical skills, and experience together in one place. It's a work in progress, and I'll keep updating it as I learn new things and build more projects.

## What's Inside

- A personal introduction and background
- Technical skills and areas of interest
- Projects I've worked on
- Education and experience
- Contact information and links

## Technologies

- React
- JavaScript
- HTML5
- CSS3

## Run locally

Use Node.js 24 and npm. From the repository root run

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm audit --audit-level=high
npm test
npm run build
npm start
```

Open http://127.0.0.1:3000/projects. The development server watches source changes. Restart after editing the HTML template or public files. Compose binds the preview to 127.0.0.1 on port 3001. For production, serve the generated build directory at the site root with directory indexes enabled. The build generates entry pages for all public routes, including /projects/ and /resume/. Keep the history fallback for other paths when supported. Keep the previous build to roll back. No API keys or write permissions are needed to build.

## How to check an update

The project list in src/portfolio.js links to revision-specific documents and screenshots. Check both against the cited Git tree before updating a revision. The linked images illustrate the repository examples and may predate the latest change. The home page shows four featured projects. The projects page contains all nine. The resume page uses the browser PDF viewer and keeps a separate download link.

The tests mount the React application, check the repository list and evidence URLs, and verify the local resume fallback. The build uses esbuild and includes linked third-party notices. A native keyboard-accessible disclosure replaces the previous accordion dependency. React Reveal still emits a lifecycle warning in development. Validate the actual hosted routes, third-party icon availability and browser PDF support separately before deploying.

Project presentation and build maintenance were AI-assisted. Automated checks are separate from personal field testing.
