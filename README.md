# Little Innovators Lab

Little Innovators Lab is a colorful, mobile-friendly showcase for electronics and coding projects for students in classes 8–12. It is a static website, so it can be published free with GitHub Pages—no server or build step required.

## Curated ATL projects

The project gallery now features 13 selected Arduino, ESP8266, and Raspberry Pi Pico projects from the ATL Classes folder. Their sketches and available circuit/build images are copied into `projects/`; the original folder is unchanged. Project cards use matching build photos or custom illustrations from `project-images/`. Large local video files and unrelated software, library, and training files were not copied. Add YouTube video IDs to each project's `videoId` field in `script.js` when videos are ready.

The copied ESP8266 sketches use `YOUR_WIFI_SSID` and `YOUR_WIFI_PASSWORD` placeholders. Replace them with your own details when testing locally, and never publish real network credentials.

Before making the repository public, confirm you have permission to publish each included sketch and image.

## Preview locally

Open `index.html` in a browser. The Google Fonts are an optional online enhancement; the site still works without them.

## Add your projects

Open `script.js` and add an entry to the `projects` array. Each project includes:

- `title`, `summary`, and `id`
- `board` (for example `Arduino`, `Raspberry Pi`, or `ESP8266`)
- `classes`, `difficulty`, and `color`
- `components` and `learning`
- `resources` (optional: links to uploaded code, diagrams, or other project files)
- `videoId` (optional: the 11-character ID from a YouTube video URL)

Project card images are mapped by project ID in the `projectImages` object in `script.js`. Add a new image under `project-images/` (or use a photo in that project's `projects/` folder) and point its project ID to the relative image path.

Example: for `https://www.youtube.com/watch?v=abcdefghijk`, set `videoId: "abcdefghijk"`. Leave it as an empty string when there is no video. A valid ID shows a privacy-enhanced YouTube embed in the project details.

Put each new project's code and circuit diagrams in its own folder under `projects/`. Then add links to the project entry in `script.js`, for example:

```js
resources: [
  { label: "Arduino code", url: "projects/smart-plant-pal/code.ino" },
  { label: "Circuit diagram", url: "projects/smart-plant-pal/circuit.png" }
]
```

Keep file names simple and use relative links so GitHub Pages can serve them.

## Publish free with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder to its root. Make sure `index.html` is at the repository root.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)`, then save.
5. After GitHub finishes publishing, use the website URL shown in the Pages settings.

Changes pushed to the selected branch will update the site. No paid hosting is needed.
