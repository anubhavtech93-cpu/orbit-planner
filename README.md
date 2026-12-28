# Orbit Planner

A self-contained, vanilla HTML/CSS/JavaScript astronomy observation planner. This AI-assisted portfolio starter estimates the positions of fixed catalog objects for a chosen observing site and time, and keeps a local field journal.

## Run
Open `index.html` in a modern browser. For an HTTP origin (recommended for reliable local storage), run:
```sh
python -m http.server 8000
```
Then open http://localhost:8000/. No build step, dependency install, account, API key, or network connection is required.

1. Enter a site nickname and latitude/longitude (east positive), date and UTC time.
2. Select **Calculate sky**. Filter the nine fixed targets by geometric altitude.
3. Pick a target or enter another target name, write an observation, and save it.
4. Export the journal as JSON to back it up. Names, notes and site settings persist in local browser storage where supported. Clearing browser data also clears the journal.

## How it works
The app converts UTC to Julian Date, estimates Greenwich mean sidereal time with a standard polynomial, applies observer longitude, and converts fixed approximate J2000 right ascension/declination into horizontal altitude/azimuth. The sky chart is a polar projection with zenith at the center and horizon on the rim. The 25° threshold is simply a planning aid.

These are approximate geometric positions for a small fixed catalog (not live telemetry or a precision ephemeris). Precession, nutation, refraction, atmospheric extinction, local obstruction, weather, brightness and daylight are not modeled. Above-horizon targets are not guaranteed observable. Planets and the Moon can be journaled manually, but their positions are not calculated.

## Tests
Run `node test.js` (Node.js 18+) to exercise the astronomy calculations and boundary cases without a browser.

## Privacy
No tracking, requests to external servers, account details or embedded secrets. The default example coordinates are not inferred from the visitor. Data is stored only in the current browser's local storage unless exported.

## Next steps
Add daylight/twilight calculations, user-editable catalog entries, and a high-precision astronomical library, then validate against a reputable external ephemeris before making precision claims.
