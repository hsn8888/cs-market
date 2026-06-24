# cs-market

This workspace now includes a minimal Apple-style website that displays live stock information.

Files added:

- `index.html` — main single-page UI
- `styles.css` — minimal Apple-like styling
- `app.js` — fetches live quotes from Financial Modeling Prep (demo API key)

Quick start:

1. Open [index.html](index.html) in your browser.
2. Enter a stock symbol (for example `AAPL`) and click "Get Quote".

Notes:

- The site uses Financial Modeling Prep's demo API key. For production or heavier use, get your own API key and replace the `apikey=demo` in `app.js` with your key.
- If you host this on a web server, make sure CORS is allowed by the chosen API or use a simple backend proxy.
