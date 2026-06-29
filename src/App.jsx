import { useState } from "react";
import { quotes } from "./quotes.js";

export default function App() {
  // The quote currently shown on screen.
  const [quote, setQuote] = useState(
    "Tap the button and let the beaver speak."
  );
  // A counter we bump on every click. Changing the React "key" of the quote
  // makes React re-mount that element, which restarts the fade-in animation.
  const [tick, setTick] = useState(0);

  function showRandomQuote() {
    // Pick a random quote from the array.
    let next = quotes[Math.floor(Math.random() * quotes.length)];

    // Tiny nicety: avoid showing the exact same quote twice in a row.
    while (next === quote && quotes.length > 1) {
      next = quotes[Math.floor(Math.random() * quotes.length)];
    }

    setQuote(next);
    setTick((t) => t + 1);
  }

  return (
    <main className="app">
      <header className="header">
        <p className="eyebrow">Find the animal within you.</p>
        <h1 className="title">Be a Beaver</h1>
      </header>

      <Beaver />

      {/* key={tick} forces a fresh element each click, replaying the animation */}
      <p className="quote" key={tick}>
        {quote}
      </p>

      <button className="button" onClick={showRandomQuote}>
        Make me feel like a beaver
      </button>

      <footer className="footer">Built one stick at a time. 🦫</footer>
    </main>
  );
}

// A small hand-drawn beaver, inline as SVG so there are no image files to manage.
function Beaver() {
  return (
    <svg
      className="beaver"
      viewBox="0 0 120 120"
      role="img"
      aria-label="A friendly cartoon beaver"
    >
      {/* tail */}
      <ellipse cx="60" cy="104" rx="26" ry="11" fill="#6b4423" />
      <path
        d="M40 100 h40 M44 104 h32 M40 108 h40"
        stroke="#4a3420"
        strokeWidth="1.5"
        opacity="0.5"
      />
      {/* body */}
      <ellipse cx="60" cy="70" rx="34" ry="32" fill="#8b5e34" />
      {/* belly */}
      <ellipse cx="60" cy="78" rx="20" ry="18" fill="#c89b6c" />
      {/* feet */}
      <ellipse cx="46" cy="98" rx="7" ry="4" fill="#5a3c22" />
      <ellipse cx="74" cy="98" rx="7" ry="4" fill="#5a3c22" />
      {/* head */}
      <circle cx="60" cy="40" r="26" fill="#8b5e34" />
      {/* ears */}
      <circle cx="40" cy="22" r="7" fill="#6b4423" />
      <circle cx="80" cy="22" r="7" fill="#6b4423" />
      {/* eyes */}
      <circle cx="51" cy="37" r="4.5" fill="#2e2017" />
      <circle cx="69" cy="37" r="4.5" fill="#2e2017" />
      <circle cx="52.5" cy="35.5" r="1.4" fill="#fff" />
      <circle cx="70.5" cy="35.5" r="1.4" fill="#fff" />
      {/* nose */}
      <ellipse cx="60" cy="46" rx="6" ry="4.5" fill="#3a281b" />
      {/* big front teeth */}
      <rect x="56" y="50" width="3.6" height="8" rx="1.2" fill="#f4d58d" />
      <rect x="60.4" y="50" width="3.6" height="8" rx="1.2" fill="#f4d58d" />
    </svg>
  );
}
