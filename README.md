# JobTrack React Assessment

A React job application tracker prepared for the Modern Frameworks for Software Development assessment, with an optional AI focus coach.

## What the app does

- Loads sample applications from `public/data/applications.json` with Axios and `useEffect`.
- Shows a dashboard with application counts.
- Lists applications with search and status filtering.
- Adds, edits, and deletes applications by updating an array held in a Jotai atom.
- Lets the user star priority applications and see their dates on a calendar.
- Highlights an application when its date is hovered or selected on the calendar.
- Requests AI-generated reasons and next steps from the focus coach; the user chooses whether to star a recommendation.
- Shares the applications array between pages through Jotai, so stars and edits appear wherever the application is shown.
- Uses Wouter for the dashboard, application list, add form, and edit form routes.

## Technology

- React and React hooks
- Axios
- Wouter
- Bootstrap CSS
- Jotai for shared application state
- Vite for local development and building

The `applicationsAtom` in `src/state/applicationsAtom.js` holds the shared application array. The Jotai `Provider` in `src/main.jsx` makes it available to the app; the dashboard, application list, and form read or update it with `useAtom`. Reloading the page loads the original sample JSON again. The AI feature uses a small local Node server only to keep the Gemini API key out of the browser; there is no database or permanent application storage.

## Run locally

1. Install Node.js if it is not already installed.
2. Open this project folder in VS Code or a terminal.
3. Run `npm install` once to install the dependencies.
4. (Optional, for the AI focus coach) Copy `.env.example` to `.env`, add your Gemini API key, and save. Keep `.env` private; it is ignored by Git.
5. In one terminal, run `npm run ai` to start the local AI proxy.
6. In a second terminal, run `npm run dev -- --host 0.0.0.0` and open the Vite address printed in the terminal.

The tracker and calendar work without the AI server. If AI is not configured, the coach explains what is missing. AI is called only after clicking **Get AI recommendations**. The request includes only application IDs, company names, job titles, statuses, and application dates; notes and location are not sent. The response is not saved.

## Assessment concept map

| Assessment requirement | Project location |
| --- | --- |
| Two or more `useState` hooks | `src/App.jsx`, `src/pages/ApplicationsPage.jsx`, `src/pages/ApplicationFormPage.jsx` |
| `useEffect` hook | Loads sample JSON in `src/App.jsx` |
| Process form controls | `src/pages/ApplicationFormPage.jsx` |
| Component with props | `ApplicationCard`, `SummaryCard`, and `StatusBadge` |
| Consume JSON/API data | Axios loads `public/data/applications.json` |
| Share state across components with Jotai | `Provider` in `src/main.jsx`, `applicationsAtom`, and `useAtom` in the pages |
| Update an array in state | Add, edit, and delete handlers |
| At least three routes | Wouter routes in `src/App.jsx` |

## Important

The sample job application information is fictional. Replace it with your own sample data before presenting if you prefer.
