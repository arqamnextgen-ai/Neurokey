"""
NeuroKey Deterministic Synthetic Signal Generator & Mock Signal Adapter
Generates realistic 8-channel EEG dynamics with Event-Related Desynchronization (ERD/ERS),
physiological artifacts (ocular blinks, EMG clenches), and simulated channel degradation.
"""
import time
import math
import numpy as np
from typing import Dict, List, Optional
from services.signal.adapter import BaseEEGAdapter, DeviceMetadata, SignalChunk, ChannelQuality, HealthStatus


class MockSignalAdapter(BaseEEGAdapter):
    def __init__(self, seed: int = 42, sampling_rate: int = 250):
        self.seed = seed
        self.sampling_rate = sampling_rate
        self.rng = np.random.RandomState(seed)
        self.channels = ["F3", "F4", "C3", "C4", "P3", "P4", "O1", "O2"]
        self.sequence_id = 0
        self.is_connected = False
        self.start_time = 0.0
        self.packets_transmitted = 0
        self.dropped_packets = 0
        
        # State machine for synthetic paradigms
        self.current_intent = "REST"  # "REST", "LEFT_HAND", "RIGHT_HAND", "FEET"
        self.simulate_artifacts = True
        self.simulate_dropouts = False
        self.phase_accumulators = np.zeros(len(self.channels))

    def connect(self) -> bool:
        self.is_connected = True
        self.start_time = time.time()
        self.sequence_id = 0
        self.packets_transmitted = 0
        self.dropped_packets = 0
        return True

    def disconnect(self) -> bool:
        self.is_connected = False
        return True

    def set_intent(self, intent: str):
        valid = ["REST", "LEFT_HAND", "RIGHT_HAND", "FEET", "PAUSE", "SELECT"]
        if intent in valid:
            self.current_intent = intent

    def set_dropout_simulation(self, enable: bool):
        self.simulate_dropouts = enable

    def get_metadata(self) -> DeviceMetadata:
        return DeviceMetadata(
            device_id="SIM-NK-8CH-RESEARCH",
            model_name="NeuroKey Synthetic Bioelectric Generator",
            is_simulation=True,
            sampling_rate_hz=self.sampling_rate,
            channel_count=len(self.channels),
            channel_names=self.channels,
            voltage_range_uv=500.0,
            firmware_version="v2.1.0-sim-deterministic",
            connection_status="CONNECTED" if self.is_connected else "DISCONNECTED"
        )

    def stream_chunk(self, sample_count: int = 50) -> SignalChunk:
        if not self.is_connected:
            raise RuntimeError("Cannot stream signal: Adapter is disconnected.")

        t_start = time.time()
        t_vector = np.linspace(0, sample_count / self.sampling_rate, sample_count, endpoint=False)
        self.sequence_id += 1
        
        # Random drop simulation check
        if self.simulate_dropouts and self.rng.rand() < 0.05:
            self.dropped_packets += 1
            # Return sparse or flat chunk
            data = np.zeros((len(self.channels), sample_count)).tolist()
            return SignalChunk(
                timestamp_start=t_start,
                timestamp_end=t_start + sample_count / self.sampling_rate,
                sampling_rate=self.sampling_rate,
                channels=self.channels,
                data=data,
                is_synthetic=True,
                sequence_id=self.sequence_id,
                quality_summary={ch: ChannelQuality(
                    channel=ch, impedance_kohm=45.0, snr_db=1.0, status="POOR", clipping=False
                ) for ch in self.channels}
            )

        channel_data = []
        quality_map = {}

        for idx, ch in enumerate(self.channels):
            # 1. Base 1/f Pink Noise Component
            noise = self.rng.normal(0, 4.0, sample_count)
            
            # 2. Alpha rhythm (8-12 Hz) prominent in occipital/parietal (P3, P4, O1, O2)
            alpha_amp = 18.0 if ch in ["O1", "O2", "P3", "P4"] else 5.0
            alpha = alpha_amp * np.sin(2 * np.pi * 10.0 * t_vector + self.phase_accumulators[idx])

            # 3. Mu / Beta rhythm (12-22 Hz) prominent in sensorimotor (C3, C4)
            mu_amp = 12.0
            # Event-Related Desynchronization (ERD) based on active intent:
            if self.current_intent == "LEFT_HAND" and ch == "C4":
                # Contralateral suppression
                mu_amp *= 0.25
            elif self.current_intent == "RIGHT_HAND" and ch == "C3":
                # Contralateral suppression
                mu_amp *= 0.25
            elif self.current_intent == "FEET" and ch in ["C3", "C4"]:
                mu_amp *= 0.4

            beta = mu_amp * np.sin(2 * np.pi * 18.0 * t_vector + self.phase_accumulators[idx] * 1.5)

            # 4. Theta wave (4-7 Hz) frontal
            theta_amp = 8.0 if ch in ["F3", "F4"] else 3.0
            theta = theta_amp * np.sin(2 * np.pi * 5.5 * t_vector)

            # 5. Mains 50 Hz interference (small hum)
            mains = 1.8 * np.sin(2 * np.pi * 50.0 * t_vector)

            signal = noise + alpha + beta + theta + mains

            # 6. Periodic Blink Artifact in Frontal Leads (F3, F4)
            if self.simulate_artifacts and ch in ["F3", "F4"] and (self.sequence_id % 40 < 5):
                # Parabolic bell shape for ocular deflection
                blink = 75.0 * np.exp(-((t_vector - 0.1) / 0.04) ** 2)
                signal += blink

            # Clipping check (+/- 250 uV)
            clipping = bool(np.any(np.abs(signal) > 240.0))
            signal = np.clip(signal, -250.0, 250.0)

            # Update phase for seamless continuity
            self.phase_accumulators[idx] = (self.phase_accumulators[idx] + 2 * np.pi * 10.0 * (sample_count / self.sampling_rate)) % (2 * np.pi)

            # Quality metrics
            imp = 3.5 + self.rng.uniform(-0.5, 0.8)
            snr = 18.5 + self.rng.uniform(-1.0, 1.5)
            status = "GOOD" if imp < 10.0 and not clipping else ("FAIR" if imp < 25.0 else "POOR")
            
            quality_map[ch] = ChannelQuality(
                channel=ch,
                impedance_kohm=round(float(imp), 2),
                snr_db=round(float(snr), 1),
                status=status,
                clipping=clipping
            )
            channel_data.append([round(float(val), 2) for val in signal])

        self.packets_transmitted += 1

        return SignalChunk(
            timestamp_start=t_start,
            timestamp_end=t_start + sample_count / self.sampling_rate,
            sampling_rate=self.sampling_rate,
            channels=self.channels,
            data=channel_data,
            is_synthetic=True,
            sequence_id=self.sequence_id,
            quality_summary=quality_map
        )

    def get_health_status(self) -> HealthStatus:
        uptime = time.time() - self.start_time if self.is_connected else 0.0
        return HealthStatus(
            is_healthy=self.is_connected,
            source_type="SIMULATION",
            uptime_seconds=round(uptime, 1),
            packets_transmitted=self.packets_transmitted,
            dropped_packets=self.dropped_packets,
            mean_impedance_kohm=4.2,
            battery_percentage=100,
            latency_ms=3.8
        )
