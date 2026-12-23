# ASTROPIC NeuroKey — Signal Visualisation Guidelines (`NEUROKEY_SIGNAL_VISUALIZATION_GUIDELINES.md`)

1. **Mandatory Provenance Labelling:** Every waveform, spectrum, and prediction displays a persistent badge indicating `SIMULATED SIGNAL (MOCK ADAPTER)` unless real hardware is connected.
2. **Colorblind-Safe Encoding:** Channel quality pairs colour with text and icon:
   - `GOOD` (`#8AA397` Sage + check icon)
   - `FAIR` (`#D4A45F` Amber + alert triangle)
   - `POOR` (`#C96C72` Coral + x-circle)
3. **Clean Backgrounds:** Oscilloscope charts sit on solid `#101B2D` (dark) with subtle `rgba(216,224,229,0.12)` graticules—never over photographs.
4. **Scientific Units:** Display sampling rate (`250 Hz`), amplitude scale (`µV/div`), impedance (`kΩ`), SNR (`dB`), and frequency bands (`Delta 0.5–4 Hz`, `Theta 4–8 Hz`, `Alpha/Mu 8–13 Hz`, `Beta 13–30 Hz`).
5. **Visible Uncertainty:** Every classification surfaces posterior probabilities, Shannon entropy ($H = -\sum p_i \log_2 p_i$), abstention threshold, and explicit `ABSTAIN / UNCERTAIN` suppression state.
