---
name: "cinematic-3d-web"
description: "Use when building or redesigning a landing page or hero with a cinematic 3D look: dark scenes, Three.js/WebGL, scroll-driven camera, particles, large type."
---

# Cinematic 3D web

Build landing pages where one 3D scene carries the page and the type and UI stay quiet around it.

## 1. Decide before coding
State these in 5 lines, then build. Ask only if the product or subject is unknown.
- Subject: the ONE hero object (product, garment, stacked chip layers, particle form, abstract shape).
- Scale: palm-sized or monumental.
- Mood: background colour, one accent, light direction.
- Story: 3-5 scroll beats, what the camera does in each.
- Type: one display face + one mono or sans for small labels.

## 2. Stack
- Default: Next.js + TypeScript + Tailwind, Three.js through React Three Fiber and drei.
- Quick prototype: one self-contained HTML file with Three.js.
- Scroll: GSAP ScrollTrigger + Lenis. One timeline drives camera, object and text.
- Models: GLB with Draco/meshopt compression. No model supplied: make it procedurally (instanced meshes, points, shaders). Never leave a grey placeholder cube.

## 3. Make scale felt
- Monumental: wide lens, low camera, object fills the frame and crops the edges, slow motion.
- Small and precise: long lens (FOV 20-35), shallow depth of field, crisp surface detail, quicker small motion.
- Add a reference cue: floating dust, fog, contact shadow, grid or horizon.

## 4. Look
- Near-black or deep single-hue background, not flat #000.
- Lighting: one strong key, one coloured rim, environment map for reflections.
- Materials: chrome, glass (transmission), iridescent or emissive. Pick one family.
- Post: restrained bloom, vignette, light grain.
- Type: large headline (clamp 3-7rem), tight leading, tiny uppercase labels, lots of empty space.
- Layout: object off-centre, text on the opposite side. Minimal top nav, one CTA.

## 5. Motion
- Ease everything (damp/lerp). No linear moves, no constant fast spinning.
- Subtle pointer parallax (a few degrees).
- Headline reveals by line; a short loader that hands off into the first shot.
- Each scroll beat changes one main thing.

## 6. Avoid
Purple-blue gradient blobs, three identical feature cards, emoji icons, centred everything, fake logos or testimonials, motion with no purpose.

## 7. Quality bar
- Cap devicePixelRatio at 2, instance repeated geometry, pause rendering off-screen, lazy-load the canvas.
- Mobile: fewer particles, no heavy post, text never over busy areas.
- Respect prefers-reduced-motion and give a static fallback if WebGL fails.
- HTML text stays real text, not baked into the canvas.
- Run it, screenshot at desktop and mobile, check the console, fix what looks weak before reporting done. Do 2 polish passes.

## Prompt template
Build a [hero/landing page] for [product]. Hero object: [thing]. Scale: [small/monumental]. Palette: [bg + accent]. Scroll beats: [1, 2, 3]. Stack: [Next.js / single HTML]. Reference mood: [screenshot or link].