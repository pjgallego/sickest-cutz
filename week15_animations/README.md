# Sickest Cutz — Week 15
Open index.html or serve this directory with `python -m http.server 8000`. Original three pages, photographs and demo booking form retained.

## Features
- CSS button hover, navigation underline and card lift transitions.
- `hero-enter` keyframe animation on page headings.
- Theme and spacing variables in css/styles.css. The original dark theme is default; the light theme overrides the same tokens. Change --accent, --bg, --panel and --text to demonstrate palette changes.
- Theme toggle on all pages; localStorage retains preference on the same origin. Reduced-motion preferences disable animations.
- WebP photos recompressed, intrinsic dimensions updated, lazy loading retained, no external dependencies.

## PageSpeed evidence — pending
1. Upload these files to the existing GitHub Pages repository, replacing the corresponding files.
2. Wait for deployment and verify the new theme toggle appears.
3. Visit https://pagespeed.web.dev/ and analyze https://pjgallego.github.io/sickest-cutz/ .
4. Select Mobile and verify Performance is at least 80. Save the actual screenshot as evidence/pagespeed-mobile.png. Repeat for desktop if desired.
5. If below 80, inspect the reported LCP, CLS and network opportunities, optimize and rerun.
6. Rezip the folder with the real screenshot before submission. No PageSpeed score has been measured for this updated version.

Booking is a client-side demonstration only; no real appointment is sent.
