---
title: Which senses help predict grasp failure?
summary: Sensor ablation for grasp-stability prediction with vision, IMU, tactile and wrist force/torque — in MuJoCo simulation and confirmed on ~10 000 real robot lifts.
period: 2026
tags: [Dexterous manipulation, Tactile sensing, MuJoCo, Sensor fusion, PyTorch]
repo: https://github.com/danielamrh/dex-multisense-grasp
order: 2
highlights:
  - Simulated Allegro-hand grasps with fingertip taxels, IMUs, camera and F/T sensor (3000 + 1500 episodes).
  - Pre-registered analysis plans with fresh test sets — several early "gains" did not survive, and the write-up says so.
  - Wrist F/T gain confirmed on real TU Dresden data (9999 trials), with streaming download of only the needed bytes.
---

## Question

Proprioception alone already predicts many grasp failures. Which additional sense — **vision, IMU, tactile or wrist force/torque** — actually adds information, and how early?

## Approach

- **Simulation (MuJoCo).** Allegro hand with 4×4×3 taxel grids per fingertip, IMUs, a wrist camera and an F/T sensor. Randomised boxes and cylinders, calibrated to ~50 % stable grasps.
- **Ablation.** Same model, different sensor combinations, evaluated at several cut-off times after lift start, with bootstrap confidence intervals.
- **Real data.** Checked on two public datasets (PoseIt and the TU Dresden grasp-stability set) by reading only the needed parts of the archives over HTTP range requests instead of terabytes of downloads.

## Results (short)

- At lift start the task is saturated: no sensor beats proprioception.
- Vision and IMU added nothing; tactile gains shrank to borderline on a fresh test set.
- **Wrist F/T** was the first sensor with a clear gain in simulation and was **confirmed on real lifts** (+0.007 AUROC at 0.15–0.20 s, CI above 0); on PoseIt it did not replicate.
