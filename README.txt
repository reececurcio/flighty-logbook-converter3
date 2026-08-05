FLIGHTY CONVERSION — VERSION 6

UPLOAD TO GITHUB PAGES
1. Delete the old files in your GitHub Pages repository.
2. Upload every file in this folder to the repository root.
3. Commit the changes and wait for GitHub Pages to deploy.
4. Delete the old Home Screen icon from your iPhone.
5. Clear Safari website data for the GitHub Pages site.
6. Open the website and confirm it says VERSION 6.0.
7. Tap Share > Add to Home Screen.

TEST
Use SAMPLE-FlightyExport.csv.
The first MIA to EIS flight was diverted to SJU and should show:
- America/New_York to America/Puerto_Rico
- 2026-02-03 18:09Z to 2026-02-03 21:47Z
- Total block time 3:38

FILES
index.html, app.js, styles.css, manifest.webmanifest, service-worker.js,
icon.svg, icon-192.png, icon-512.png, apple-touch-icon.png, favicon-32.png.

IMPORTANT
The app processes the Flighty CSV in Safari. Airport time zones for the American/Envoy-oriented network are bundled. Airport coordinates are downloaded from the public OurAirports dataset for night-time calculations. If a new airport is missing from the bundled time-zone map, the app clearly identifies the airport instead of guessing.
