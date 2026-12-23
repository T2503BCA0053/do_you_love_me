# Do You Love Me?

A small romantic-themed interactive web experience with a particle heart, two valid answer paths and a celebratory video for a positive response. Built using HTML, CSS and vanilla JavaScript.

## Run
Open `index.html` (or `do_you_love_me.html`) in your browser, or serve with `python -m http.server 8000`. No CDN, service or install step required.

## Why this update
The original page depended on external Three.js, GSAP and GIF scripts, and answer handling was coupled to WebGL startup. A missing library or unsupported GPU could disable the entire interaction. The local Canvas renderer now projects deterministic 3D heart particles without those external libraries; answer logic works independently even without Canvas. The No button remains a valid keyboard/touch choice rather than jumping outside the viewport. Other improvements:
- Local responsive layout and semantic native controls with focus management.
- No third-party network resources, no video autoplay requirement.
- Pause animation, reduced-motion support, DPR cap and no animation while backgrounded.
- Root entry point for static hosting. Original checked-in MP4 retained, but its origin/license was not established; verify rights before public reuse. You can remove the clip and use the displayed heart independently.

## Files
`index.html`: entry, `do_you_love_me.html`: UI, `do_you_love_me.css`: styles, `app.js`: particles and UI state, `cute love gif.mp4`: existing media. `tests/app.test.js`: logic tests.

## Test
`node --test tests/app.test.js`. Also review on mobile/desktop, keyboard and reduced-motion mode before publishing.

**Portfolio description:** Dependency-free interactive Valentine-style web experience with a projected 3D particle heart, responsive layout and accessible Yes/No interactions.

No live GitHub changes made.

Run all state and simulated entrypoint tests using `node --test tests/*.test.js`. See QA.md.
