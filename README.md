# WHIZZY VAULT // Password Strength Check

A client-side password strength analyzer with a cyber-security-console aesthetic.
Pure HTML + CSS + vanilla JS. **Your password never leaves the page** — all analysis
runs in your browser, nothing is sent over the network, logged, or stored.

## Run it

It's a static site. Either:

- **Just open `index.html`** in any modern browser (double-click it), or
- Serve the folder (recommended, so the async Clipboard API works on `https`/`localhost`):

```bash
# from this folder
python -m http.server 8000
# then open http://localhost:8000
```

> Opening via `file://` works too — the **Copy** button falls back to
> `document.execCommand('copy')` since the async Clipboard API is restricted
> outside secure contexts.

## Offline

The page loads the [zxcvbn](https://github.com/dropbox/zxcvbn) library from a CDN
(with a verified Subresource-Integrity hash). A copy is **also bundled locally as
`zxcvbn.js`**, and `index.html` falls back to it automatically if the CDN is
blocked or you're offline. So everything works with no network at all.
If for some reason zxcvbn can't load, the tool drops to a charset-entropy
heuristic so it still functions (clearly labeled in the UI).

## What it measures (real math, no fake scoring)

- **Charset entropy** — `length × log2(pool)`, where the pool is the size of the
  character classes actually present (a–z = 26, A–Z = 26, 0–9 = 10, ASCII symbols
  = 33, non-ASCII/emoji = +100). This is the *naive upper bound* assuming each
  character was chosen uniformly at random — which is why we show it next to
  zxcvbn rather than on its own. Code points are counted with `Array.from`, so an
  emoji counts as one character, not two.
- **zxcvbn entropy & crack time** — the realistic, dictionary-aware estimate.
  Entropy shown as `log2(guesses)`; crack times shown for both offline fast
  hashing (10¹⁰ guesses/s) and online throttled (100/hour) attacks, straight from
  zxcvbn.
- **Score 0–4** → Very Weak → Weak → Fair → Good → Strong, from zxcvbn.

## Languages

Bilingual UI — **English / العربية**. Click the language button in the header to
toggle; Arabic switches the whole page to RTL. The choice is remembered via
`localStorage` (the language code only — never the password). Crack-time
estimates and scanner findings are translated too; the password field and the
strength gauge stay LTR so passwords and numbers read correctly.

## Features

- Live, debounced analysis as you type.
- Animated "scan" strength meter with tiered colors (red → amber → lime → cyan).
- Live requirements checklist: length ≥ 12, lowercase, uppercase, number, symbol,
  no common patterns.
- Scanner findings for: **common/leaked passwords**, **sequential characters**
  (`1234`, `abcd`), **repeated characters** (`aaaa`), and **keyboard runs**
  (`qwerty`, `asdf`) — detected by our own logic *and* surfaced from zxcvbn's
  matched patterns/feedback.
- Show / hide toggle.
- **Generate strong password** — cryptographically random via
  `crypto.getRandomValues` with unbiased rejection sampling, one of each class
  guaranteed, then Fisher–Yates shuffled. Ambiguous characters (`l/1/I/O/0`)
  omitted for readability.
- **Copy** button (async Clipboard API with `file://` fallback).

## Files

| File          | Purpose                                            |
|---------------|----------------------------------------------------|
| `index.html`  | Markup + CDN/local zxcvbn loader                   |
| `styles.css`  | Cyber-console theme (scanlines, grid, glow, meter) |
| `app.js`      | All analysis logic, detectors, generator           |
| `zxcvbn.js`   | Bundled local copy of zxcvbn (offline fallback)    |
| `favicon.svg` | Cyan shield/lock glyph                             |

## Edge cases handled

- **Empty input** → meter resets, status returns to `STANDBY`, metrics blanked.
- **Very long input** → zxcvbn estimate is capped to the first 100 code points
  (labeled in the UI) to avoid the browser freezing; charset entropy uses the
  full length.
- **Emoji / non-ASCII** → counted as single code points; adds to the entropy pool.
- **Known weak password** (e.g. `password123`, `qwerty`) → flagged instantly as
  COMMON/KEYBOARD and scored Very Weak.

---

secured by **WHIZZY** · eJPTv2

© 2026 by the Goat Khalid Alblwi · WHIZZY. All rights reserved.
