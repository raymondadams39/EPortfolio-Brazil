# Study abroad e-portfolio

## Before you share it
In `index.html`, search for `EDIT` and update each spot (LinkedIn profile, About me, reflections).

## Add photos or videos
1. Put files in `media/`. The file name becomes the caption: `04-street-mural.jpg` shows as "Street mural". Numbers set the order.
2. `git add media && git commit -m "Add photos" && git push`

Netlify rebuilds the gallery automatically.

- Use JPG, PNG, GIF, WEBP, MP4 (H.264) or WEBM. Convert iPhone HEIC and MOV files first.
- Keep files small (GitHub rejects files over 100 MB). Put long videos on YouTube.
- Photo location data stays in the files, so remove it before uploading if it matters.

## Preview on your computer
`node build.js && python3 -m http.server`, then open http://localhost:8000
