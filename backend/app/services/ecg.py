import math

from app.schemas.content import EcgDemo

RATE = 250
# (position in beat, width, height in mV)
WAVES = [(0.18, 0.025, 0.12), (0.33, 0.008, -0.1), (0.36, 0.011, 1.0),
         (0.39, 0.009, -0.22), (0.62, 0.045, 0.3)]


def synthetic_ecg(seconds: int = 6, bpm: int = 72) -> EcgDemo:
    samples = []
    for i in range(seconds * RATE):
        phase = (i / RATE * bpm / 60) % 1
        value = sum(h * math.exp(-(((phase - at) / w) ** 2) / 2) for at, w, h in WAVES)
        samples.append(round(value, 4))
    return EcgDemo(synthetic=True, sample_rate_hz=RATE, unit="mV", samples=samples)
