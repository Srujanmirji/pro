---
title: Vision3D — Photo-to-GLB/USDZ 3D Pipeline
banner: /works/screenshots/vision-3d.webp
year: 2026
role: Full-Stack & 3D Pipeline Engineering
tags: [Next.js, FastAPI, TripoSR, Three.js, AR / USDZ]
link: https://vision3d-sigma.vercel.app
repo: https://github.com/Srujanmirji/Vision3D
---

Vision3D converts a single uploaded or phone-captured photo into a **textured 3D model (GLB / USDZ)** that users can inspect in 360° or launch directly in mobile AR via QR code.

## Product & Technical Flow

- **Use-Phone QR Handoff:** Desktop users scan a QR code to shoot an object on their phone camera while the model reconstructs automatically on the desktop session.
- **Shape-Preserving Modes:** Added dedicated **Round** (bottles, cans, jars) and **Box** (packaging, books, phones) wrapping modes so labels and printed text stay sharp in 3–5 seconds, alongside **TripoSR** local GPU reconstruction.
- **Stack:** Next.js App Router + Three.js + Google `model-viewer` frontend proxied to a Python 3.13 FastAPI job-queue backend with zero-login anonymous sessions.


*Preview: project website, captured 3 December 2026.*
