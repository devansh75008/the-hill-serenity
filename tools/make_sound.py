"""Makes assets/site/hill-ambience.mp3, the site's background sound.

Everything is generated here (no recordings), so there is no licence to manage.
Every layer wraps around the loop, so the join cannot be heard.
Run from the repo root: python3 tools/make_sound.py   (needs numpy and ffmpeg)
"""
import subprocess
import numpy as np

SR, LOOP, PAD = 44100, 64, 0.5           # app.jsx loops the LOOP seconds after the first 0.25 s
N = SR * LOOP
rng = np.random.default_rng(7)
freqs = np.fft.rfftfreq(N, 1 / SR)
hz = lambda midi: 440 * 2 ** ((midi - 69) / 12)


def add(track, at, sound, pan=0.0, gain=1.0):
    """Mix a mono sound in at a time, wrapping past the end of the loop."""
    i = (int(at * SR) + np.arange(len(sound))) % N
    a = (pan + 1) * np.pi / 4
    track[0, i] += sound * gain * np.cos(a)
    track[1, i] += sound * gain * np.sin(a)


def noise(shape):
    """Looping noise with the given spectrum, at unit loudness."""
    x = np.fft.irfft(shape * np.exp(2j * np.pi * rng.random(len(freqs))), N)
    return x / np.sqrt(np.mean(x ** 2))


def swell(cycles, depth):
    """Slow rise and fall that repeats with the loop."""
    t = np.arange(N) / N
    w = sum(np.sin(2 * np.pi * (c * t + rng.random())) for c in cycles) / len(cycles)
    return 1 - depth * (0.5 + 0.5 * w)


def reverb(track, seconds, low, high):
    n = int(seconds * SR * 1.5)
    out = np.empty_like(track)
    band = 1 / (1 + (low / np.maximum(freqs, 1)) ** 4) / (1 + (freqs / high) ** 4)
    for c in range(2):
        ir = np.zeros(N)
        ir[:n] = rng.standard_normal(n) * np.exp(-6.9 * np.arange(n) / (seconds * SR))
        ir[:n] *= np.minimum(1, np.arange(n) / (0.03 * SR))
        ir /= np.sqrt(np.sum(ir ** 2))
        out[c] = np.fft.irfft(np.fft.rfft(track[c]) * np.fft.rfft(ir) * band, N)
    return out


# Soft pad: eight slow chords in D major
pad = np.zeros((2, N))
chords = [(38, 57, 62, 66, 69), (35, 57, 62, 66, 69), (43, 59, 62, 66, 69), (45, 57, 62, 64, 69),
          (38, 57, 62, 64, 66), (42, 57, 61, 64, 69), (43, 59, 62, 66, 71), (45, 57, 61, 64, 69)]
for k, chord in enumerate(chords):
    t = np.arange(int(12 * SR)) / SR     # each 8 s chord overlaps the next by 4 s
    env = np.sin(np.pi / 2 * np.clip(t / 4, 0, 1)) ** 2 * np.sin(np.pi / 2 * np.clip((12 - t) / 4, 0, 1)) ** 2
    for j, m in enumerate(chord):
        for side in (-1, 1):
            f = hz(m) * (1 + side * 0.0012)
            v = sum(np.sin(2 * np.pi * f * h * t + rng.random() * 6.28) / h ** 2.4 for h in (1, 2, 3, 4))
            add(pad, k * 8 - 2, v * env, side * 0.6, 0.5 if j == 0 else 0.3)

# Plucked notes, like a soft kalimba, sparse and a little uneven in time
pluck = np.zeros((2, N))
melody = [(0, 74), (1.5, 78), (3, 81), (5, 78), (8, 74), (10, 76), (11.5, 78), (16, 79), (17.5, 78), (19, 74), (21, 71),
          (24, 73), (26, 76), (27.5, 81), (32, 78), (33.5, 76), (35, 74), (37, 69), (40, 73), (42, 76), (43.5, 78),
          (48, 83), (49.5, 81), (51, 78), (53, 74), (56, 76), (58, 73), (60, 69)]
for at, m in melody:
    t = np.arange(int(4 * SR)) / SR
    f = hz(m)
    v = np.sin(2 * np.pi * f * t) * np.exp(-1.7 * t) + 0.22 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-3.5 * t) \
        + 0.06 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-14 * t)
    v *= np.minimum(1, t / 0.006) * np.minimum(1, (4 - t) / 0.3)
    add(pluck, at + rng.uniform(0, 0.05), v, rng.uniform(-0.35, 0.35), rng.uniform(0.7, 1))

# Songbirds: short whistled phrases, far apart
birds = np.zeros((2, N))
def whistle(f0, f1, dur, bend=0.0, trill=0.0):
    t = np.arange(int(dur * SR)) / SR
    x = t / dur
    f = f0 + (f1 - f0) * x + bend * np.sin(np.pi * x) + trill * np.sin(2 * np.pi * 26 * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * x) ** 1.3
songs = [[(0, 3100, 2700, .22, 250, 0), (.3, 2700, 3300, .18, 0, 0), (.55, 3300, 2500, .32, 200, 0)],
         [(0, 3900, 3500, .09, 0, 0), (.15, 3900, 3500, .09, 0, 0), (.3, 3900, 3500, .09, 0, 0), (.45, 4000, 3300, .2, 0, 0)],
         [(0, 2400, 2450, .35, 120, 0), (.45, 2900, 2200, .4, 0, 60)]]
for at, s, pan, g in [(4, 0, -.7, .8), (13.5, 1, .6, .5), (20.5, 2, -.3, .7), (29, 0, .75, .5), (37.8, 1, -.6, .6),
                      (45, 2, .4, .8), (46.8, 0, -.8, .4), (54.5, 1, .2, .45), (61, 2, -.5, .5)]:
    for d, a, b, dur, bend, trill in songs[s]:
        add(birds, at + d, whistle(a, b, dur, bend, trill), pan, g)

# Breeze in the trees and a stream further off
breeze, stream = np.zeros((2, N)), np.zeros((2, N))
for c in range(2):
    breeze[c] = noise(1 / (1 + (90 / np.maximum(freqs, 1)) ** 4) / np.maximum(freqs, 30) ** 0.9 / (1 + (freqs / 1400) ** 2)) * swell((2, 3, 5), 0.75)
    stream[c] = noise(np.exp(-(np.log(np.maximum(freqs, 1) / 900) / 0.55) ** 2)) * swell((7, 11, 17), 0.25)
for at in rng.uniform(0, LOOP, 900):     # water drops
    t = np.arange(int(0.06 * SR)) / SR
    f = rng.uniform(500, 1500)
    add(stream, at, np.sin(2 * np.pi * f * (t + 3 * t ** 2)) * np.exp(-70 * t) * np.minimum(1, t / .002), rng.uniform(-.8, .8), rng.uniform(.3, 1.6))

level = lambda x, db: x / np.sqrt(np.mean(x ** 2)) * 10 ** (db / 20)
mix = (level(pad, -27) + level(reverb(pad, 3.5, 150, 2500), -31) + level(pluck, -28) + level(reverb(pluck, 3, 200, 5000), -31)
       + level(birds, -42) + level(reverb(birds, 2.2, 800, 6000), -43) + level(breeze, -37) + level(stream, -40))
mix *= 0.6 / np.abs(mix).max()
n = int(PAD / 2 * SR)
out = np.concatenate([mix[:, -n:], mix, mix[:, :n]], axis=1)   # spare sound at both ends hides the MP3 padding
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                "-b:a", "112k", "assets/site/hill-ambience.mp3"], input=out.T.astype("<f4").tobytes(), check=True)
