# Be a Beaver 🦫

A tiny, playful motivational web app. Tap one big button and a beaver tells you
something inspiring (or a real beaver fact). Built with React, no backend, no
internet needed once it's running.

---

## How to run it

You need **Node.js** installed once on your computer. Get the LTS version from
https://nodejs.org/ if you don't have it.

### macOS
Double-click **`run.command`**.
- First launch installs everything and may take a minute.
- A browser tab opens at `http://localhost:5173`.
- The first time, macOS may block the file: see **"macOS blocked it?"** below.

### Windows
Double-click **`run.bat`**.

### Linux / any terminal
```bash
cd be-a-beaver
npm install   # first time only
npm run dev
```

Leave the little terminal window open while you use the app. Close it (or press
`Ctrl+C` in it) to stop the app.

---

## macOS blocked it?

If you see *"Apple could not verify 'run.command' is free of malware"*, that's
normal for downloaded scripts. 
Easiest fix: Go to System Settings → Privacy & Security → scroll to “run.command was blocked” → Allow Anyway
Alternative fix: open Terminal and run

```bash
cd ~/Downloads/be-a-beaver
xattr -d com.apple.quarantine run.command
chmod +x run.command
```

Then double-click `run.command` again. (Adjust the path if you unzipped it
somewhere other than Downloads.)

---

## File structure

```
be-a-beaver/
├── index.html          # the page React loads into
├── package.json        # project info + dependencies
├── vite.config.js      # build/dev-server settings
├── run.command         # macOS launcher (double-click)
├── run.bat             # Windows launcher
├── run.sh              # Linux launcher
├── README.md
└── src/
    ├── main.jsx        # starts React, mounts <App />
    ├── App.jsx         # the whole app: button, quote, beaver drawing
    ├── quotes.js       # the list of quotes/facts (edit me!)
    └── styles.css      # colors, layout, animations
```

---

## Want to change something?

- **Add a quote:** open `src/quotes.js` and add another line to the array.
- **Change a color:** open `src/styles.css` — the palette is at the very top.
- **Change the button text or title:** open `src/App.jsx`.

Big things start small. Build your dam one stick at a time.
