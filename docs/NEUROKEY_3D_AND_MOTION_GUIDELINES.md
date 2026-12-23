# ASTROPIC NeuroKey — 3D & Motion Guidelines (`NEUROKEY_3D_AND_MOTION_GUIDELINES.md`)

## Principles
- Motion clarifies **signal flow**, **spatial hierarchy**, and **time evolution**—never decoration for its own sake.
- **Reduced Motion:** Respects `prefers-reduced-motion` and provides an explicit in-app **Reduced Motion** toggle that freezes continuous animation and switches to static diagrams.
- **2D Fallbacks:** Every interactive 3D neural pathway view provides a clean **2D Schematic Toggle** and works responsively on mobile viewports without WebGL crashes.

## Implemented Visualisations
1. **3D Neural Pathway Canvas (`NeuralPathway3D.tsx`)** — Interactive HTML5 3D-projected node/edge architecture connecting the 8-channel 10-20 sensor montage (`F3, F4, C3, C4, P3, P4, O1, O2`) through DSP, Feature Extraction, ML Inference, and Safe Action layers. Drag to orbit, hover nodes to inspect implementation status (`IMPLEMENTED` vs `PROPOSED`). Explicitly labelled as an **abstract architectural representation, not a brain scan**.
2. **4D-Style Time-Window Signal Explorer** — Scrubs across a recorded/simulated multi-channel epoch over time, combining spatial channel depth, frequency-band intensity, and time-series progression. Labelled clearly as a **time-and-space visualisation**.
