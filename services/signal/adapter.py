"""
NeuroKey Standard EEG Adapter Interface and Data Contracts
Enforces provider-neutral architecture and strict hardware truthfulness.
"""
from abc import ABC, abstractmethod
from typing import Dict, List, Optional, Generator
from pydantic import BaseModel, Field
import time
import numpy as np


class DeviceMetadata(BaseModel):
    device_id: str
    model_name: str
    is_simulation: bool = True
    sampling_rate_hz: int = 250
    channel_count: int = 8
    channel_names: List[str] = ["F3", "F4", "C3", "C4", "P3", "P4", "O1", "O2"]
    voltage_range_uv: float = 500.0
    firmware_version: str = "v1.4.0-sim"
    connection_status: str = "CONNECTED"


class ChannelQuality(BaseModel):
    channel: str
    impedance_kohm: float
    snr_db: float
    status: str  # "GOOD", "FAIR", "POOR", "DISCONNECTED"
    clipping: bool = False


class SignalChunk(BaseModel):
    timestamp_start: float
    timestamp_end: float
    sampling_rate: int
    channels: List[str]
    data: List[List[float]]  # shape: [channels, samples]
    is_synthetic: bool = True
    sequence_id: int
    quality_summary: Dict[str, ChannelQuality] = {}


class HealthStatus(BaseModel):
    is_healthy: bool
    source_type: str  # "SIMULATION" or "HARDWARE"
    uptime_seconds: float
    packets_transmitted: int
    dropped_packets: int
    mean_impedance_kohm: float
    battery_percentage: Optional[int] = 100
    latency_ms: float = 4.2


class BaseEEGAdapter(ABC):
    """Abstract provider-neutral EEG interface contract."""

    @abstractmethod
    def connect(self) -> bool:
        """Initialize connection to device or synthetic generator."""
        pass

    @abstractmethod
    def disconnect(self) -> bool:
        """Safely release and close the acquisition pipeline."""
        pass

    @abstractmethod
    def get_metadata(self) -> DeviceMetadata:
        """Return hardware / mock device properties and channel mapping."""
        pass

    @abstractmethod
    def stream_chunk(self, sample_count: int = 50) -> SignalChunk:
        """Retrieve next synchronized window of signal samples."""
        pass

    @abstractmethod
    def get_health_status(self) -> HealthStatus:
        """Return diagnostic health and communication integrity."""
        pass
