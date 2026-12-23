# ASTROPIC NeuroKey — Implementation Plan (`NEUROKEY_IMPLEMENTATION_PLAN.md`)

1. **Stage 1–3 (Audit & Inventory):** Complete repository audit, verify backend capabilities and synthetic data caveats, author all 12 required markdown docs.
2. **Stage 4–6 (Brand, Typography, Colour & Imagery):** Update `apps/web/index.html` and `apps/web/src/index.css` with Sora, Didot, Source Serif 4, Inter, IBM Plex Mono, and the 10-token neurotechnology palette; generate 4 local scientific assets under `apps/web/public/images/`.
3. **Stage 7 (Public Research Website):** Implement full client-side router supporting all 13 public routes with editorial compositions, verified disclosures, and local imagery.
4. **Stage 8–10 (Signal Lab, 3D/4D Visualisation & Workspaces):** Build interactive `NeuralPathway3D` (with 2D fallback & reduced motion), `NeuralSignalLab` (connected to live `/ws/telemetry` + local deterministic simulation fallback), `ModelWorkspace`, `ThoughtToTextWorkspace` (correction + uncertainty + human approval), `CalibrationLab`, and `ResearchLibrary`.
5. **Stage 11 (Privacy & Consent UX):** Wire `PrivacyConsentView` to `/api/consent/*`, `/api/audit/logs`, and `/api/assistant/*`.
6. **Stage 12–14 (Verify, Serve & Publish):** Run `npm run build`, `pytest`, launch local servers for verification, and commit & push to GitHub.
