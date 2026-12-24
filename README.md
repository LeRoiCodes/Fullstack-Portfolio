# Full-stack portfolio

Brandon Nyamkimbi's software portfolio: a home page with a live system simulation, and case studies that step through a real request. Built with Vite, React and React Router.

## Run it

```
npm install
npm run dev
```

`npm run build` creates the production files and `npm run lint` checks the code.

## Where things are

- `src/data/`: all text on the site. Edit these files to change content.
- `src/data/caseStudies/`: one file per case study, listed in `index.js`.
- `src/pages/`: one file per page.
- `src/components/`: parts used inside pages. `RequestPath.jsx` is the step-through.
- `src/simulation/`: the job queue simulation. `jobQueue.js` holds the rules and `useJobQueue.js` runs it.
- `src/styles/`: `tokens.css` holds the light and dark colours.

## Add a case study

1. Copy `src/data/caseStudies/complyos.js` and change the content. Check every step against the project's code.
2. Add it to `src/data/caseStudies/index.js`.
3. Set `caseStudy` to its slug on the project in `src/data/projects.js`.
