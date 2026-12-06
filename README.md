<img src="assets/icon.svg" width="64" height="64" alt="">

# portfolio-website-glm

Jiaqi Zhao's personal portfolio + exportable CV. Plain HTML, CSS and JavaScript —
**no frameworks, no build step**. Edit a file, refresh the browser, done.

## Pages

| Page         | What it is                                                        |
|--------------|-------------------------------------------------------------------|
| `index.html` | Portfolio: hero, about, journey (timeline synced to a world map), QualityBuilds, games & projects, awards + certificate gallery, skills, contact |
| `cv.html`    | Standardised CV. Renders from the same data. Print → **Save as PDF** for the A4 export |

## How to edit content

**Everything you'd want to change lives in one file: [`assets/js/data.js`](assets/js/data.js).**

- Profile, email, links → `DATA.profile`
- Timeline + map events → `DATA.timeline` (each event has `date`, `type`, `place`,
  `coords [lat, lng]`, optional `path` for a route, `desc`)
- Business section → `DATA.business` (+ your store screenshots in `assets/img/`)
- Projects, awards, skills, interests → same pattern
- Certificates → `DATA.certificates` (title each scan — they're in `assets/img/certs/`)

Sections that are mostly prose (hero, about) are edited directly in `index.html`.

### Adding a timeline event

```js
{
  id: "my-trip",
  date: "May 2027",
  dateISO: "2027-05",          // used for sorting
  title: "Somewhere new",
  type: "travel",              // education | work | project | travel | award
  place: "City, Country",
  coords: [48.8566, 2.3522],   // lat, lng — the map flies here
  zoom: 11,
  desc: "One honest sentence."
}
```

## Exporting the CV

Open `cv.html` → click **Print / Save as PDF** → choose “Save as PDF”.
The print stylesheet pins it to A4 and strips the toolbar automatically.

## Running locally

Just open `index.html`. For map tiles you need to be online (the Leaflet library
itself is bundled in `assets/vendor/`, so everything else works offline).

```bash
# or serve it properly:
python3 -m http.server 8000
```

## Deploying

It's a static site — drop the folder on GitHub Pages, Netlify, Vercel, or any
web hosting and it works as-is.

## Map data

The journey map uses OpenStreetMap data via CARTO's free tile service and
[Leaflet](https://leafletjs.com) (MIT, bundled). Coordinates live in `data.js`.
