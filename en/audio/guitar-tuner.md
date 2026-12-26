---
title: "Online Guitar & Chromatic Tuner"
description: "Real-time browser microphone chromatic tuner with ±50¢ needle accuracy, A4 430–450 Hz calibration, and plucked reference tones for Guitar, Ukulele, Bass, and Violin."
url: "https://xingzuoshe.cn/en/audio/guitar-tuner/"
lang: "en"
category: "Audio tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Online Guitar & Chromatic Tuner

> Real-time browser microphone chromatic tuner with ±50¢ needle accuracy, A4 430–450 Hz calibration, and plucked reference tones for Guitar, Ukulele, Bass, and Violin.

- **Interactive tool**: https://xingzuoshe.cn/en/audio/guitar-tuner/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Click Start microphone tuner and allow mic access, then pluck a string near your microphone.
2. Watch the detected note name, frequency (Hz), and ±50¢ cents needle and tune until the indicator centers in the green ±5¢ zone.
3. Adjust A4 reference pitch (430–450 Hz) if needed, or click any string button for Guitar (Standard, Drop D, Half-step down), Ukulele, Bass, or Violin to hear a reference tone.

## Downloads and limitations

Zero external dependencies; microphone audio is analyzed strictly locally via Web Audio and never uploaded. Requires HTTPS or localhost; background noise or strong harmonics can affect low-string readings.

## Built-in instrument tuning presets

| Instrument / Tuning | Open strings (low to high) | Common use |
| --- | --- | --- |
| Guitar Standard | E2 – A2 – D3 – G3 – B3 – E4 | Everyday acoustic, classical, and electric guitar tuning |
| Drop D / Half-Step Down | D2–A2–D3–G3–B3–E4 / Eb2–Ab2–Db3–Gb3–Bb3–Eb4 | Rock riffs, fingerstyle depth, or easier vocal range |
| Ukulele Standard (GCEA) | G4 – C4 – E4 – A4 | Soprano, concert, and tenor ukulele standard tuning |
| 4-String Bass / Violin | E1–A1–D2–G2 (Bass) / G3–D4–A4–E5 (Violin) | Band rhythm section and orchestral equal-temperament tuning |

## Frequently asked questions

### How does the browser tuner detect pitch, and is audio recorded?

It analyzes live microphone frames locally with Web Audio using normalized autocorrelation and parabolic interpolation to compute frequency and ±50¢ cents offset. Audio is discarded immediately and never recorded or uploaded.

### Why does the tuning needle jump around on low strings?

Background noise or ringing adjacent strings can confuse pitch detection. Mute unused strings gently and pluck near the soundhole or neck pickup in a quiet room for steadier readings.

### When should I change the A4 calibration (430–450 Hz)?

Standard modern concert pitch is A4 = 440 Hz. Orchestras or classical ensembles sometimes tune to 442 Hz or 443 Hz; adjusting the A4 slider updates both mic detection and reference tones together.

## Related tools

- [Online Metronome](https://xingzuoshe.cn/en/audio/tone-metronome.md): Zero-dependency Web Audio metronome with 30–260 BPM range, tempo presets, 2/4–6/8 time signatures, Tap Tempo and Spacebar toggle.
- [Online Tone Generator & Speaker Test](https://xingzuoshe.cn/en/audio/tone-generator.md): Zero-dependency Web Audio frequency generator (20–20,000 Hz) with sine/triangle/square/sawtooth waveform preview and stereo L/R balance test.
- [Mic, Camera & Speaker Test](https://xingzuoshe.cn/en/audio/mic-camera-test.md): Zero-dependency microphone volume meter, webcam preview with resolution info and PNG snapshot, plus 440 Hz speaker check.
