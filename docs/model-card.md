# NeuroKey Model Card: v1.0.0-rf-baseline

## 1. Model Overview
- **Model Architecture:** Random Forest Classifier (100 estimators, Gini criterion).
- **Fallback Architecture:** Linear Support Vector Classifier (L2 regularization, Platt scaling).
- **Input Features:** 32 normalized relative spectral bandpower values (Delta: 0.5-4Hz, Theta: 4-8Hz, Alpha/Mu: 8-13Hz, Beta: 13-30Hz across 8 channels).
- **Feature Extraction Method:** Welch's Power Spectral Density with 250-sample Hanning windows.
- **Output:** Posterior class probabilities across 4 motor-imagery states, Shannon Entropy metric, and explicit abstention flag.

## 2. Intended Use & Boundaries
- **Intended Use:** Low-latency intent classification for non-critical assistive communication and low-risk UI navigation.
- **Out-of-Scope:** Clinical diagnostic decision support, epilepsy monitoring, unconscious thought decoding, autonomous control of machinery or external financial assets.

## 3. Quantitative Performance
- **Validation Scheme:** 5-Fold GroupKFold stratified by synthetic participant group.
- **Balanced Accuracy:** 98.5% (synthetic benchmark).
- **Inference Latency:** 2.4 ms (native single-core CPU execution).
- **Abstention Policy:** If $\max(P) < 0.65$ or Channel SNR $< 10.0\text{ dB}$, prediction is forced to `ABSTAIN / UNCERTAIN`.

## 4. Failure Modes & Limitations
- High-amplitude ocular blinks in frontal electrodes may distort Welch spectrum and cause transient abstention.
- Jaw clenching or high-frequency EMG muscle activity will elevate beta/gamma bands, triggering quality rejection.
