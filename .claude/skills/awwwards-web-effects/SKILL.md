---
name: "awwwards-web-effects"
description: "Use when building an Awwwards-style site with a signature 3D/WebGL hero effect: action spiral, dynamic hand, infinite gallery, zero gravity, 3D environment, dust hologram."
---

# Awwwards-style web effects

Build ONE signature interactive effect as the hero/intro of a site, then calm, readable content below it. The effect is the hook; clarity is the product. Never stack several heavy effects on one page.

## Default stack
- Vite + React + TypeScript (or plain HTML if a single-file page is requested)
- Three.js via @react-three/fiber + @react-three/drei; @react-three/postprocessing for bloom/noise/chromatic aberration
- GSAP + ScrollTrigger for scroll choreography; Lenis for smooth scroll (wire Lenis into ScrollTrigger.update)
- Physics: @react-three/rapier (3D) or matter-js (2D DOM)
- Custom GLSL shaders for particles/distortion; GLTF/GLB models compressed with gltf-transform (Draco/Meshopt), textures as KTX2/WebP
- If a CDN single file: load three, gsap, lenis from cdn.jsdelivr.net/npm

## The six effects (recipes)

### 1. Action spiral
Objects (cards, frames, product shots) arranged along a helix that spins/advances with scroll.
- Position each item i: angle = i*step + scrollProgress*2π*turns; x=cos(angle)*r, z=sin(angle)*r, y=i*pitch - scroll*height.
- Items face the camera (lookAt) or face outward; scale/opacity by depth (z) for fog feel.
- Dark background, glints via bloom, slight motion blur feel via lerped velocity -> skew.
- Use InstancedMesh if >50 items.

### 2. Dynamic hand
A 3D hand model (rigged GLB) that follows the cursor/scroll and "reaches" toward content; big editorial serif typography wraps around it (e.g. "College / would / land / You").
- Load rigged hand GLB; drive wrist rotation from pointer (lerp 0.08), finger bones curl on hover/click.
- Translucent/glassy or iridescent material (MeshPhysicalMaterial: transmission, roughness 0.15, iridescence).
- Text layered in DOM with mix-blend-mode or z-split (some words in front, some behind the 3D canvas) for depth.
- Soft pastel backdrop, floating small particles (petals/hearts) drifting.

### 3. Infinite gallery
Endless grid/tunnel of images you can drag or scroll in any direction.
- Plane grid wrapped with modulo positioning so tiles recycle (never actually infinite geometry).
- Drag with inertia (velocity decay 0.92); scroll adds Z or Y travel.
- Shader on planes: bend/curve by velocity (vertex displacement), RGB-shift on fast movement.
- Click a tile -> GSAP Flip/camera tween into a detail view.

### 4. Zero gravity
Product images/stickers/cards floating weightlessly; user can grab, throw, and they bump each other around a central hero object.
- matter-js with world.gravity.y = 0 (DOM elements synced to bodies) or Rapier with gravityScale 0.
- Gentle random impulses so nothing ever fully rests; walls at viewport edges.
- Cursor is a kinematic body that pushes items; drag constraint to throw.
- White/clean background so the chaos reads as playful, not messy.

### 5. 3D environment
A navigable low-poly or wireframe room/world (corporate HQ, office, city) where sections of the site are locations.
- Scroll moves the camera along a CatmullRomCurve3 path; each stop reveals a DOM panel.
- Stylized materials: flat colors, red accents on black, grid floor, fog, retro UI overlay text.
- Hotspots (raycast) open content; keep a visible nav so users never get lost.
- Optional: "million piece" variant – a glass panel/title surrounded by instanced 3D flowers/objects with bloom.

### 6. Dust hologram
A model (logo, product, character) rendered as thousands of particles that blow apart and reassemble.
- Sample points from the mesh surface (MeshSurfaceSampler) into a BufferGeometry -> THREE.Points.
- Vertex shader: position = mix(target, scattered, uProgress) + curl noise(uTime) * uProgress.
- Trigger: scroll, hover, or cursor proximity (per-particle push in shader using uMouse).
- Additive blending, small round sprites, cool white/cyan, hologram scanlines + a pedestal/ring UI beneath.
- Use GPGPU (FBO ping-pong) if >200k particles.

## Visual language (all effects)
- Typography: one striking display face (editorial serif or bold grotesk/mono) + one clean body face. Huge headings, tiny UI labels in uppercase mono.
- Palette: max 3 colors + neutrals; dark for spiral/hologram/environment, light/pastel for hand/zero-gravity.
- Grain/noise overlay at 3–6% opacity; subtle vignette.
- Custom cursor (dot + lagging ring) that morphs on interactive targets.
- Preloader with real progress (THREE.LoadingManager) that hands off into the hero animation.
- Micro-UI: corner labels, coordinates, timestamps, small pill buttons – gives the "studio site" feel.

## Non-negotiables
- Performance: cap devicePixelRatio at 2 (1.5 on mobile); pause render loop when canvas is off-screen (IntersectionObserver); dispose geometries/textures on unmount; target 60fps on a mid laptop.
- Mobile: lighter fallback (fewer particles, no postprocessing, tap instead of hover). Test at 390px wide.
- Accessibility: honor prefers-reduced-motion with a static/simplified version; all content reachable without the effect; real HTML text for headings (not baked into textures); keyboard-focusable nav.
- Content below the hero is plain, fast, readable. Clarity over clever.

## Workflow
1. Ask (or infer) which of the six effects, brand/product, palette mood, and single-file vs project.
2. Build the effect in isolation first with placeholder assets (primitives or sampled text geometry if no model provided).
3. Wire scroll/pointer choreography with GSAP + Lenis.
4. Add visual polish: postprocessing, grain, cursor, typography, preloader.
5. Add reduced-motion + mobile fallback, then performance pass.
6. Deliver: runnable code, a list of the assets to swap (models, images, fonts), and the knobs to tune (counts, speeds, colors) exposed as constants at the top of the file.