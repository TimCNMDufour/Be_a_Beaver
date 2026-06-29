#!/bin/bash
# Be a Beaver — macOS launcher.
# Double-click this file to install dependencies (first run only) and start the app.

# Move into the folder this script lives in, so it works no matter where it's run from.
cd "$(dirname "$0")" || exit 1

# Make sure Node.js / npm is installed.
if ! command -v npm >/dev/null 2>&1; then
    echo "Node.js was not found."
    echo "Please install it (LTS version) from https://nodejs.org/ and then run this again."
    read -r -p "Press Enter to close..."
    exit 1
fi

# Install dependencies the first time only (when node_modules doesn't exist yet).
if [ ! -d "node_modules" ]; then
    echo "Setting up Be a Beaver (first run only, this may take a minute)..."
    npm install
fi

echo "Starting Be a Beaver..."
echo "Your browser will open at http://localhost:5173"
echo "Leave this window open while you use the app. Press Ctrl+C here to stop it."

# Start the dev server. The --open flag (in package.json) opens the browser.
npm run dev
