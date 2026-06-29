#!/bin/bash
# Be a Beaver — Linux launcher.
cd "$(dirname "$0")" || exit 1

if ! command -v npm >/dev/null 2>&1; then
    echo "Node.js was not found. Install it (LTS) from https://nodejs.org/ and run this again."
    exit 1
fi

if [ ! -d "node_modules" ]; then
    echo "Setting up Be a Beaver (first run only)..."
    npm install
fi

echo "Starting Be a Beaver at http://localhost:5173 ..."
npm run dev
