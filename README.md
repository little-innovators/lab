# Little Innovators Lab

Little Innovators Lab is a colorful, mobile-friendly showcase for electronics and coding projects for students in classes 8–12. It is a static website, so it can be published free with GitHub Pages—no server or build step required.

## Curated ATL projects

The project gallery includes 13 selected Arduino, ESP8266, and Raspberry Pi Pico projects from the ATL Classes folder, plus 100 project ideas. The selected projects' sketches and available circuit/build images are copied into `projects/`; the original folder is unchanged. Project cards use matching build photos or custom illustrations from `project-images/`. Large local video files and unrelated software, library, and training files were not copied. Each project's detail page includes a YouTube search link until you add a video ID to its `videoId` field in `script.js`.

Selecting a project's image, name, or Explore link opens its detail page in a new tab. The shared `project.html` page reads the project ID from the URL and shows its overview, uses, parts, build guide, available code, reference images, and YouTube link. Missing code or diagrams are identified as unavailable instead of being fabricated. The 100 idea projects have generated build guides but do not include project-specific code or diagrams.

The home page also has an Electronics 101 section with safe, regulated-5V beginner lessons for one LED, series LEDs, and parallel LEDs. To add a lesson video later, set that lesson's `youtubeUrl` in the `basicsLessons` array in `script.js`; an empty value shows a YouTube search link for the lesson.

The copied ESP8266 sketches use `YOUR_WIFI_SSID` and `YOUR_WIFI_PASSWORD` placeholders. Replace them with your own details when testing locally, and never publish real network credentials.

Before making the repository public, confirm you have permission to publish each included sketch and image.

## Preview locally

Open `index.html` in a browser. To test inline source previews and the copy-code button, serve the folder over HTTP (the browser may block `fetch()` when opening the page directly as a `file://` URL):

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/`. The Google Fonts are an optional online enhancement; the site still works without them.

## Add your projects

Open `script.js` and add an entry to the `projects` array. Each project includes:

- `title`, `summary`, and `id`
- `board` (for example `Arduino`, `Raspberry Pi`, or `ESP8266`)
- `classes`, `difficulty`, and `color`
- `components` and `learning`
- `buildSteps` (optional: step-by-step build instructions)
- `resources` (optional: links to uploaded code, diagrams, or other project files)
- `videoId` (optional: the 11-character ID from a YouTube video URL)

Project card images are mapped by project ID in the `projectImages` object in `script.js`. Add a new image under `project-images/` (or use a photo in that project's `projects/` folder) and point its project ID to the relative image path.

Example: for `https://www.youtube.com/watch?v=abcdefghijk`, set `videoId: "abcdefghijk"`. Leave it empty until the video is ready; the detail page will show a YouTube search link for the project. A valid ID shows a privacy-enhanced embed and a direct Watch on YouTube link. `projectImages` maps each project ID to its card and detail-page illustration.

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
