# ASTROPIC NeuroKey — Typography System (`NEUROKEY_TYPOGRAPHY.md`)

| Role | Font Stack | Usage |
|---|---|---|
| **Display Headings** | `'Sora', 'Didot', 'Bodoni Moda', Georgia, serif` | Major product statements, hero headline, navigation brand mark |
| **Editorial / Research Headings** | `'Source Serif 4', 'Didot', Georgia, serif` | Research storytelling, methodology essays, scientific explanations |
| **Main Interface** | `'Inter', system-ui, -apple-system, sans-serif` (+ `.font-didot-accent` for editorial Didot numerals/titles) | Controls, cards, forms, navigation, accessibility-first body copy |
| **Technical Data** | `'IBM Plex Mono', monospace` | Signal labels, sampling rates (`250 Hz`), channel IDs (`F3, F4, C3, C4, P3, P4, O1, O2`), model outputs, metadata, processing states |

## Readability & Hierarchy
- Minimum body size: `14px`–`16px` with generous line-height (`1.6` for editorial text).
- Tabular numerals (`font-variant-numeric: tabular-nums`) on all live telemetry values so numbers do not jitter during 5 Hz WebSocket updates.
- High-contrast ink pairing: `#101B2D` / `#303A46` on `#F7F8F7`; `#F7F8F7` / `#D8E0E5` on `#101B2D`.
