---
name: "web-wow-effects"
description: "Use when building a landing page, hero or portfolio that needs a signature interactive effect: exploded view, particles, liquid, magnetic or gravity type, spotlight, infinite zoom, split-flap."
---

# Web wow effects

Build polished, interactive website effects that feel designed, not like a code demo.

## Workflow
1. Get the brand or product, audience, and the one message the hero must land. Pick sensible defaults if not given.
2. Choose ONE hero effect (two at most per page, never in the same viewport). Match it to the message.
3. Set art direction before code: one background, one text colour, one accent, one display font, one body font.
4. Build it, run it in a browser, screenshot desktop and 390px mobile, scroll and hover through it, fix what looks off.

## Look
- A small nav, a huge short headline (2-4 words, tight tracking, clamp(3rem, 9vw, 9rem)), one line of support text, one button.
- Headline on one side, effect on the other, with lots of empty space.
- Pick a mood per page: editorial (cream, serif italic accent), tech (near-black, white, lime or electric accent), or bold (one saturated flat colour, black type).
- Avoid default purple gradients, glass cards everywhere and emoji icons.

## Stack
Plain HTML/CSS/JS, or React/Next if the project already uses it. GSAP + ScrollTrigger for scroll, Lenis for smooth scrolling, Three.js for 3D and particles, Canvas 2D or WebGL shaders for pixel effects. Use Matter.js only for real collisions.

## Effects
1. **Exploded view**: pin the section; a scrubbed timeline separates layers or GLB meshes along one axis, fades in leader lines and labels, then reassembles. Store each part's original position.
2. **Before/after hero**: two complete heroes with different art direction, stacked. Reveal with clip-path: inset(0 0 0 var(--x)). Draggable round handle, pointer events, arrow-key support.
3. **Liquid distortion**: SVG feTurbulence + feDisplacementMap, or a fragment shader with a noise displacement. Tie strength to scroll velocity or section progress and ease back to 0 so text ends sharp.
4. **Particle portrait**: sample image pixels into a Three.js Points buffer; z from brightness. Parallax and local repulsion from the cursor, spring back. Ask for the user's photo or use a generated shape.
5. **Dither explosion**: ordered (Bayer) dither the image into points; on scroll, push each radially and stretch into streaks with additive blending. Reverse on scroll up.
6. **Magnetic type**: one span per letter; within a radius, push away from the cursor and spring back. Animate transform only. Keep the full word in aria-label.
7. **Spotlight reveal**: two aligned layers; the top uses mask-image: radial-gradient(circle at var(--x) var(--y), ...). The hidden layer must say something worth finding. On touch, drag or auto-drift.
8. **Gravity headline**: letters drop with gravity, bounce off the floor, rotate, can be dragged and thrown. Add a reset button.
9. **Infinite zoom**: pin; scale each scene from a focal point so the next, nested inside it, fills the viewport. Scale exponentially so speed feels even; cross-swap layers to keep them crisp.
10. **Split-flap headline**: one word in a fixed phrase cycles through options; each character flips as top and bottom halves with rotateX, staggered. Fix the width to the longest word.

## Quality bar
- 60fps: animate transform and opacity; cap devicePixelRatio at 2; fewer particles on mobile; pause rendering when off screen.
- Respect prefers-reduced-motion with a static, complete version.
- Content and the call to action stay readable and usable without the effect, with a fallback if WebGL fails.
- No horizontal scroll, no layout shift, no console errors.

## Output
Working files, how to run them, and the 3-4 values to tweak (strength, speed, count, colours).