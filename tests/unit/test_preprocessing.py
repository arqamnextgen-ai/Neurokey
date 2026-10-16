"""
Unit tests for Butterworth bandpass, 50Hz notch filter, and Welch bandpower calculation.
"""
import pytest
import numpy as np
from services.inference.preprocessor import EEGPreprocessor


def test_notch_filter_attenuates_50hz():
    preprocessor = EEGPreprocessor(sampling_rate=250)
    t = np.linspace(0, 2.0, 500, endpoint=False)
    
    # 50 Hz pure sine wave
    pure_50hz = np.array([np.sin(2 * np.pi * 50.0 * t)] * 8)
    filtered = preprocessor.filter_signal(pure_50hz)

    orig_power = np.mean(pure_50hz ** 2)
    filtered_power = np.mean(filtered ** 2)
    
    # Power at 50Hz must be severely attenuated (by at least 80%)
    assert filtered_power < 0.2 * orig_power, "50Hz mains power must be attenuated by notch filter."


def test_relative_bandpower_sum():
    preprocessor = EEGPreprocessor(sampling_rate=250)
    # Generate 1s of random signal across 8 channels
    dummy_signal = np.random.randn(8, 250)
    features = preprocessor.extract_bandpowers(dummy_signal)
    
    assert len(features) == 32  # 8 channels * 4 bands
    
    # Check that for each channel, the sum of relative powers approximates 1.0 (within epsilon of out-of-band energy)
    for ch in range(8):
        ch_bands = features[ch * 4 : (ch + 1) * 4]
        total = np.sum(ch_bands)
        assert 0.8 <= total <= 1.05, f"Relative bandpowers for channel {ch} should sum to ~1.0, got {total}"
