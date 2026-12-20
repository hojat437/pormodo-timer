# Tempo — Pomodoro Timer

Tempo is a focused, responsive Pomodoro timer for planning work sessions, taking breaks, and keeping track of progress. It runs in the browser and saves timer state, tasks, session history, and preferences locally.

## Features

- Focus, short break, and long break sessions (25, 5, and 15 minutes).
- Accurate countdown based on real timestamps, including after switching tabs or refreshing the page.
- Automatic short break recommendations and a long break after every four completed focus sessions.
- Start, pause, resume, reset, and safe session mode switching.
- Create, edit, complete, delete, and select tasks for a focus session.
- Statistics for daily and weekly focus, completed tasks, and recent session history.
- Persistent dark and light themes, completion sounds, and optional browser notifications.
- Responsive layout with reduced-motion support.

## Getting started

### Requirements

- Node.js and npm

### Install and run

```bash
git clone <https://github.com/hojat437/pormodo-timer.git>
cd <repository-directory>
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development server reloads when source files change.

`npm start` runs the same development server.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm start` | Start the development server. |
| `npm test` | Run the Jest and React Testing Library test suite. |
| `npm run build` | Create an optimized production build in `build/`. |

## Project structure

```text
src/
├── components/       # Timer, tasks, session, statistics, and shared UI
├── context/          # Shared Pomodoro state and actions
├── hooks/            # Timer behavior
├── pages/            # Home and statistics views
├── services/         # Local storage, sound, and browser notifications
├── utils/            # Timer constants and time formatting
├── App.js            # Application shell and page selection
└── index.js          # React entry point
```

## Data and privacy

Tempo stores its data in the browser's LocalStorage. Tasks, session history, timer state, and preferences stay in that browser and are not sent to a server. Clearing site data removes the saved information.

Browser notifications require permission. Sound playback depends on browser audio support and settings.

## Production build

```bash
npm run build
```

Deploy the generated `build/` directory to a static hosting provider. Configure the host to serve `index.html` for the application route.

## Tech stack

- React 19
- Create React App (`react-scripts`)
- JavaScript and CSS
- Jest and React Testing Library
