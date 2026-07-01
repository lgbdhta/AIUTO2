# AIUTO 3D Interactive Website

This is a ready-to-open static website concept for AIUTO / Luca Grivet Brancot.

## Files

- `index.html` — main page structure and copy
- `styles.css` — visual design, responsive layout, 3D look, animations
- `app.js` — YouTube background rotation, 3D neural canvas, tilt cards and interactions

## How to preview

Open `index.html` in a browser. For the smoothest YouTube autoplay behavior, serve the folder from a local server:

```bash
cd aiuto_3d_website
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

## How to change rotating YouTube backgrounds

Open `app.js` and edit the `AIUTO_VIDEOS` array near the top:

```js
const AIUTO_VIDEOS = [
  { id: "O6CyCK20Hug", title: "SHOWREEL — AIUTO — AI Straight to the Brain — 2025" },
  { id: "wQA9Xt2P9Ik", title: "AIUTO — AI Straight to the Brain" }
];
```

Use only the video ID, not the full YouTube URL. Example:

```text
https://www.youtube.com/watch?v=O6CyCK20Hug
```

The ID is:

```text
O6CyCK20Hug
```

## Notes

- YouTube background playback depends on browser autoplay rules, so videos are muted and embedded via `youtube-nocookie.com`.
- If a video owner disables embedding, the fallback animated background still works.
- Replace placeholder copy/pricing/contacts directly in `index.html` when needed.
