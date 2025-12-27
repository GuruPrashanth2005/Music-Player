# Tamil Music Player - Setup Guide

## How to Run
1. Open `index.html` in any modern web browser.
2. The application is static and requires no backend server.

## Adding Songs
1. Place your MP3 files in `assets/audio/`.
2. Update `js/songs.js` with the correct filenames (e.g., `src: 'assets/audio/mysong.mp3'`).
3. You can also add cover images to `assets/images/` and update the `cover` property.

## Troubleshooting
- **Audio not playing?** browser security policies might block local file access for audio/visualizers in some cases.
  - **Solution**: Use a local server (e.g., Live Server extension in VS Code) or `npx serve` from the directory.
  - If opening `file://`, audio usually works, but `AudioContext` (Visualizer) might be restricted.

## Features
- Login/Signup (LocalStorage).
- Browse by Mood, Actor, Director.
- Search Functionality.
- Persistent Favorites.
- Interactive Visualizer.
