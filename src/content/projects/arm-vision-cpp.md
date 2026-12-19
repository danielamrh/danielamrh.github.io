---
title: Camera-guided control of a low-cost robot arm in C++
summary: A 4-DOF hobby arm driven by an ESP32 and a Raspberry Pi — serial protocol, kinematics, camera calibration, marker pose and motion planning in modern C++.
period: 2026
tags: [C++20, OpenCV, Eigen, Raspberry Pi, ESP32, CMake]
repo: https://github.com/danielamrh/arm-vision-cpp
order: 3
highlights:
  - Cross-platform C++20 code base (Windows + Raspberry Pi), CMake presets, 51 unit tests incl. pty-based serial tests.
  - Pi Camera calibrated with ChArUco (0.59 px RMS); focal length verified against a ruler with marker pose.
  - Firmware with synchronised smooth servo moves; safety checks before every motion.
---

A learning project to get fluent in modern C++ on hardware I own: a MeArm-style arm with four SG90 servos.

## Stack

- **Firmware** (ESP32-S3, PlatformIO): text protocol, synchronised smooth moves.
- **Host library**: Win32 and POSIX serial ports, robot driver interface with a simulated driver, forward/inverse kinematics, motion planning with easing functions.
- **Vision**: ChArUco camera calibration, ArUco marker pose via `solvePnP`, frame sources for webcams and the Pi Camera Module 3 (libcamera YUV pipe).

## Lessons

Hardware gives honest feedback: the parallelogram linkage meant the forearm angle is absolute, servo power must never come from the Pi's USB, and the reachable workspace of the real arm is much smaller than the CAD suggested.

<!-- TODO: add a short GIF/video of the arm to public/images and set `image:` above. -->
