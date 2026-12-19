# Gunaseelan.G Portfolio

A responsive, interactive portfolio built with React, TypeScript, Vite and Lucide icons.

## Run locally

On Windows, double-click **Start Portfolio.cmd** to start the site and open the correct address automatically. Keep its window open while using the site.

Alternatively, from PowerShell in this folder run

```sh
npm.cmd install
npm.cmd run dev
```

Open the address printed in the terminal, usually `http://127.0.0.1:5173/`. If the port is already in use, Vite chooses the next available one. To create and preview a production build, run `npm.cmd run build` and `npm.cmd run preview`.

## Update content

Edit `src/content.ts` for profile details, project descriptions, links and skills. The portrait is stored in `public/gunaseelan-portrait.webp`. The experience and introduction sections are in `src/main.tsx`, and the visual design is in `src/styles.css`.

Project filters, case-study dialogs, mobile navigation, contact links, email copying and a printable profile are included. The print action resets the project filter to include every project.

Review the project descriptions, technologies and experience titles before publishing. They were assembled from earlier conversations. Project repository links and a résumé PDF were not supplied.

## Deploy

Connect the repository to Vercel or Netlify. Use `npm run build` as the build command and `dist` as the output directory. The site is static and requires no backend.
