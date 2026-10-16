"""
Unit tests for deterministic EEG signal generation and adapter contracts.
"""
import pytest
import numpy as np
from services.signal.generator import MockSignalAdapter


def test_deterministic_generator_reproducibility():
    adapter1 = MockSignalAdapter(seed=123)
    adapter1.connect()
    chunk1 = adapter1.stream_chunk(sample_count=100)
    adapter1.disconnect()

    adapter2 = MockSignalAdapter(seed=123)
    adapter2.connect()
    chunk2 = adapter2.stream_chunk(sample_count=100)
    adapter2.disconnect()

    np.testing.assert_array_almost_equal(
        np.array(chunk1.data),
        np.array(chunk2.data),
        err_msg="Synthetic EEG generation must be strictly reproducible given identical seed."
    )


def test_channel_mapping_and_voltage_limits():
    adapter = MockSignalAdapter(seed=42)
    adapter.connect()
    chunk = adapter.stream_chunk(sample_count=250)
    
    assert len(chunk.channels) == 8
    assert chunk.channels == ["F3", "F4", "C3", "C4", "P3", "P4", "O1", "O2"]
    
    # Assert signals stay within physiological bounds (-250 to +250 uV)
    arr = np.array(chunk.data)
    assert np.all(arr >= -250.0)
    assert np.all(arr <= 250.0)
    adapter.disconnect()


def test_motor_imagery_contralateral_mu_suppression():
    """Verify that simulating LEFT_HAND suppresses mu rhythm in contralateral C4."""
    adapter = MockSignalAdapter(seed=99)
    adapter.connect()

    adapter.set_intent("REST")
    rest_chunk = adapter.stream_chunk(sample_count=500)
    c4_idx = adapter.channels.index("C4")
    rest_c4_var = np.var(rest_chunk.data[c4_idx])

    adapter.set_intent("LEFT_HAND")
    left_chunk = adapter.stream_chunk(sample_count=500)
    left_c4_var = np.var(left_chunk.data[c4_idx])

    assert left_c4_var < rest_c4_var, "Contralateral C4 power must decrease during simulated left hand motor imagery."
    adapter.disconnect()
