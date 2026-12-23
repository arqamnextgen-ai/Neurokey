# ASTROPIC NeuroKey — Colour Palette (`NEUROKEY_COLOR_PALETTE.md`)

| Token Name | CSS Variable | Hex | Role |
|---|---|---|---|
| **Neural Midnight** | `--nk-midnight` | `#101B2D` | Dark signal-analysis environments, hero canvas, telemetry framing |
| **Clinical White** | `--nk-clinical-white` | `#F7F8F7` | Research, accessibility, documentation, and configuration surfaces |
| **Neural Teal** | `--nk-teal` | `#3C9B91` | Primary signal-flow visualization, active verified pathways, primary accent |
| **Synaptic Cyan** | `--nk-cyan` | `#69B9C8` | Secondary waveform highlights, interactive data cursors, telemetry links |
| **Cerebral Violet** | `--nk-violet` | `#8277B5` | Reserved sparingly for model inference, classification layers, and entropy |
| **Graphite** | `--nk-graphite` | `#303A46` | Primary body text on light surfaces, dark UI hairlines |
| **Soft Silver** | `--nk-silver` | `#D8E0E5` | Structural dividers, borders, inactive states on light surfaces |
| **Research Sage** | `--nk-sage` | `#8AA397` | Verified calm states, healthy/nominal status accents |
| **Signal Amber** | `--nk-amber` | `#D4A45F` | `SIMULATED` badges, caution states, abstention / `UNCERTAIN` warnings |
| **Alert Coral** | `--nk-coral` | `#C96C72` | `POOR` signal quality, consent revoked, consequential action approval gate |

## Accessibility Rule
**Never use colour alone** to communicate signal quality, data provenance, or safety state. Every status indicator pairs colour with a distinct **icon** and an explicit **uppercase monospace label** (`SIMULATED`, `GOOD`, `FAIR`, `POOR`, `ABSTAIN / UNCERTAIN`, `NEEDS APPROVAL`).
