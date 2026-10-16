# Multi-stage Dockerfile for NeuroKey Platform
# Stage 1: Backend & Signal Gateway
FROM python:3.10-slim as backend

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

COPY services/ /app/services/
COPY tests/ /app/tests/

RUN pip install --no-cache-dir \
    fastapi \
    uvicorn \
    numpy \
    scipy \
    scikit-learn \
    pytest \
    pydantic \
    httpx \
    websockets

ENV PYTHONPATH=/app
EXPOSE 8000

CMD ["uvicorn", "services.api.main:app", "--host", "0.0.0.0", "--port", "8000"]
