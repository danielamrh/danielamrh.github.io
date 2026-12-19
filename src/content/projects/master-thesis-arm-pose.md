---
title: Sparse-sensor IMU/UWB fusion for upper-limb motion tracking
summary: "Master's thesis at ETH Zurich (RELab), grade 1.0 — real-time arm trajectory estimation from a few body-worn IMUs plus UWB ranging, comparing an Extended Kalman Filter with LSTM and Transformer models."
period: Sep 2025 – Mar 2026
tags: [IMU, UWB, Sensor fusion, EKF, LSTM, Transformer]
repo: https://github.com/danielamrh/ETH_RELab_masters_thesis
order: 6
highlights:
  - Real-time trajectory estimation of the upper limb from sparse wearable sensors.
  - Classical baseline (Extended Kalman Filter) compared with learned models (LSTM, Transformer) in PyTorch.
  - Graded 1.0.
---

Master's thesis (M.Sc. Mechatronics and Robotics, TUM), carried out as a visiting student at the Rehabilitation Engineering Lab of ETH Zurich.

## Problem

Tracking arm motion with only a few wearable sensors is attractive for rehabilitation, but inertial sensors drift and cannot observe absolute position. Ultra-wideband (UWB) distances between body-worn tags add the missing constraint.

## Approach

- Fusion of IMU and UWB measurements for real-time trajectory estimation.
- An Extended Kalman Filter as model-based baseline.
- Learned estimators (LSTM, Transformer) in PyTorch, trained with synthetic sensor data derived from motion capture (AMASS).

<!-- TODO: add the main quantitative result (e.g. position error EKF vs. LSTM vs. Transformer) and a figure. -->
