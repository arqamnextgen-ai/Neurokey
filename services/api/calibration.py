"""
NeuroKey Guided Calibration State Machine and Personalization Manager
Conducts structured, opt-in calibration protocols with visual countdowns and trial logging.
"""
from typing import Dict, List, Optional
from pydantic import BaseModel, Field
import time
import uuid


class CalibrationTrial(BaseModel):
    trial_index: int
    prompt_label: str  # "REST", "LEFT_HAND", "RIGHT_HAND", "FEET"
    duration_seconds: float = 4.0
    status: str = "PENDING"  # "PENDING", "RECORDING", "COMPLETED", "FAILED"
    mean_snr_db: float = 0.0
    quality_passed: bool = True


class CalibrationSession(BaseModel):
    session_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    participant_id: str
    status: str = "IDLE"  # "IDLE", "RUNNING", "PAUSED", "COMPLETED", "CANCELLED"
    current_trial_idx: int = 0
    total_trials: int = 12
    trials: List[CalibrationTrial] = []
    created_at: float = Field(default_factory=time.time)
    completed_at: Optional[float] = None
    personalized_threshold: float = 0.72


class CalibrationManager:
    def __init__(self):
        self.active_session: Optional[CalibrationSession] = None

    def start_calibration(self, participant_id: str) -> CalibrationSession:
        labels = ["REST", "LEFT_HAND", "RIGHT_HAND", "FEET"]
        trials = []
        trial_counter = 0
        for _ in range(3):  # 3 repetitions of each task = 12 trials
            for label in labels:
                trials.append(CalibrationTrial(
                    trial_index=trial_counter,
                    prompt_label=label,
                    duration_seconds=4.0,
                    status="PENDING"
                ))
                trial_counter += 1

        self.active_session = CalibrationSession(
            participant_id=participant_id,
            status="RUNNING",
            current_trial_idx=0,
            total_trials=len(trials),
            trials=trials
        )
        # Mark first trial as RECORDING
        if self.active_session.trials:
            self.active_session.trials[0].status = "RECORDING"
        return self.active_session

    def advance_trial(self) -> Optional[CalibrationSession]:
        if not self.active_session or self.active_session.status != "RUNNING":
            return None

        idx = self.active_session.current_trial_idx
        if idx < len(self.active_session.trials):
            self.active_session.trials[idx].status = "COMPLETED"
            self.active_session.trials[idx].mean_snr_db = 19.2
            self.active_session.trials[idx].quality_passed = True

        self.active_session.current_trial_idx += 1
        if self.active_session.current_trial_idx >= len(self.active_session.trials):
            self.active_session.status = "COMPLETED"
            self.active_session.completed_at = time.time()
            self.active_session.personalized_threshold = 0.75
        else:
            self.active_session.trials[self.active_session.current_trial_idx].status = "RECORDING"

        return self.active_session

    def cancel_calibration(self) -> Optional[CalibrationSession]:
        if self.active_session:
            self.active_session.status = "CANCELLED"
            return self.active_session
        return None
