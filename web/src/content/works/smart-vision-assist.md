---
title: Smart Vision Assist — Offline Accessibility App
year: 2026
role: Mobile Architecture & On-Device ML Engineering
tags: [Kotlin, Jetpack Compose, CameraX, TensorFlow Lite, YOLOv8]
repo: https://github.com/Srujanmirji/SmartVisionAssist
---

Smart Vision Assist is a native **offline Android accessibility assistant** engineered to help blind and visually impaired users navigate their surroundings independently with zero cloud dependency.

## Why On-Device Inference

- **Zero Latency & Privacy by Default:** Chose on-device **TensorFlow Lite + YOLOv8 Nano (640×640)** over cloud APIs so spatial guidance works with **no internet connection** and **no user camera data leaving the device**.
- **30 FPS CameraX + Monocular Distance:** Estimates physical object distance in meters via pinhole camera geometry and translates detections into deduplicated **Text-to-Speech** spatial cues (*"Person ahead at 1.8 meters"*).
- **Safety & Accessibility UX:** Combines haptic obstacle warnings within 1.0 m, low-light torch toggle, session history logs, and one-tap emergency SOS dialing (112) in a high-contrast Material Design 3 interface.
