# Focus Timer

A small Pomodoro-style focus timer that runs entirely in the browser. Pick a focus or break length, watch the ring count down, and track your daily session streak — all in vanilla HTML/CSS/JS with no build step or dependencies.

## Features

- Focus (25 min), short break (5 min), and long break (15 min) modes
- Animated countdown ring with start/pause and reset controls
- Daily session streak, saved in `localStorage`
- Lightweight task list to jot down what you're focusing on
- A short celebration + sound when a session finishes

## Running locally

This is a static site with a tiny Node server for local development (no dependencies to install):

```bash
node serve.js
```

Then open http://localhost:8743 in your browser.

You can also just open `index.html` directly in a browser, though some features (like relative asset loading) work best when served over HTTP.

## Desktop app

The app can also run as a standalone desktop app via Electron:

```bash
npm install
npm start
```

To build a standalone `.app` you can install in `/Applications`:

```bash
npm run dist
```

The packaged app is written to `dist/mac-arm64/Focus Timer.app` (macOS). It's unsigned, so it's meant for local personal use rather than distribution.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | App markup |
| `style.css` | Styling |
| `script.js` | Timer logic, streak tracking, and task list |
| `serve.js` | Minimal static file server for local development |
| `electron/main.js` | Electron entry point for the desktop app |
