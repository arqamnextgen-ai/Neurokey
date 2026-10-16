"""
NeuroKey Preprocessing and Feature Extraction Pipeline
Version: 1.2.0-butterworth-welch
Performs bandpass filtering (0.5-40 Hz), 50 Hz notch rejection, and relative bandpower extraction.
"""
import numpy as np
from scipy import signal
from typing import List, Tuple, Dict


class EEGPreprocessor:
    def __init__(self, sampling_rate: int = 250, lowcut: float = 0.5, highcut: float = 40.0, notch_freq: float = 50.0):
        self.sampling_rate = sampling_rate
        self.lowcut = lowcut
        self.highcut = highcut
        self.notch_freq = notch_freq
        self.version = "1.2.0-butterworth-welch"

        # Pre-compute filter coefficients
        nyq = 0.5 * sampling_rate
        low = lowcut / nyq
        high = highcut / nyq
        self.b_band, self.a_band = signal.butter(4, [low, high], btype='bandpass')
        
        # Notch filter for mains hum
        q_factor = 30.0
        w0 = notch_freq / nyq
        self.b_notch, self.a_notch = signal.iirnotch(w0, q_factor)

    def filter_signal(self, data: np.ndarray) -> np.ndarray:
        """
        Apply zero-phase forward-backward filtering across all channels.
        Input shape: (channels, samples)
        """
        filtered = np.zeros_like(data)
        for i in range(data.shape[0]):
            # If sequence length is too short for filtfilt, fallback to lfilter
            if data.shape[1] > 27:
                notched = signal.filtfilt(self.b_notch, self.a_notch, data[i])
                filtered[i] = signal.filtfilt(self.b_band, self.a_band, notched)
            else:
                notched = signal.lfilter(self.b_notch, self.a_notch, data[i])
                filtered[i] = signal.lfilter(self.b_band, self.a_band, notched)
        return filtered

    def extract_bandpowers(self, window_data: np.ndarray) -> np.ndarray:
        """
        Extract relative spectral bandpowers (Delta, Theta, Alpha/Mu, Beta) for each channel.
        Window data shape: (channels, samples)
        Returns flattened feature vector of size: channels * 4
        """
        features = []
        bands = [
            (0.5, 4.0),   # Delta
            (4.0, 8.0),   # Theta
            (8.0, 13.0),  # Alpha / Mu
            (13.0, 30.0)  # Beta
        ]

        for ch_idx in range(window_data.shape[0]):
            ch_signal = window_data[ch_idx]
            n_samples = len(ch_signal)
            if n_samples < 16:
                # Fallback to zero features
                features.extend([0.25, 0.25, 0.25, 0.25])
                continue

            # Compute power spectral density using Welch's method
            nperseg = min(n_samples, self.sampling_rate)
            freqs, psd = signal.welch(ch_signal, fs=self.sampling_rate, nperseg=nperseg)
            total_power = np.sum(psd) + 1e-12

            # Compute power across canonical frequency bands
            band_powers = []
            for low, high in bands:
                idx_band = np.logical_and(freqs >= low, freqs <= high)
                band_powers.append(np.sum(psd[idx_band]))

            canonical_total = np.sum(band_powers) + 1e-12
            for bp in band_powers:
                features.append(float(bp / canonical_total))

        return np.array(features)
