---
title: VAJRA (वज्र) — Multi-Source Convective Nowcasting
year: 2026
role: Product & Mission-Control Console Engineering
tags: [TypeScript, Next.js, GeoSpatial AI, SIH 2026, NCMRWF / MoES]
link: https://vajra-ivory.vercel.app/console
repo: https://github.com/Srujanmirji/VAJRA
---

Built for **Smart India Hackathon 2026 (Problem Statement 26084)** sponsored by the **National Centre for Medium Range Weather Forecasting (NCMRWF)** & **Ministry of Earth Sciences (MoES)**, VAJRA is an operational 0–6 hour convective nowcasting cockpit for thunderstorms, hail, and cloudbursts.

## Operational Product Design

> **Forecaster-First Principle:** Guidance for IMD meteorologists — never an autonomous public warning system. Every Common Alerting Protocol (CAP 1.2) bulletin requires explicit human verification before dissemination, and Numerical Weather Prediction (NWP) outputs remain strictly read-only.

## Physics-Grounded Pipeline (Every 5 Minutes)

- **Multi-Sensor Fusion:** Synchronizes Doppler Weather Radar (DWR S/C/X-band reflectivity & radial velocity), INSAT-3DR/3DS geostationary IR/water-vapor feeds, and ground lightning stroke streams onto a unified **1 km Cartesian grid**.
- **Early Convective Initiation (CI):** Flags rapid satellite cloud-top cooling (`<= -4 K / 15 min` with `Tb < 265 K`) **15–25 minutes before radar reflectivity appears**.
- **Hazard Detection Engines:** Models Hail (`POH` & `MESH mm`), Downburst/Microburst radial divergence dipoles, IMD-standard Cloudburst clusters (`>= 100 mm/h` over `>= 20 km²`), and Schultz `2σ` lightning flash jumps.
