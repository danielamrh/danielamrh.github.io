---
title: Cable insertion on a real robot — Forgis × NVIDIA hackathon
summary: Three days in Zurich with a team of five, teaching a UFactory 850 to pick up SFP and SC cable ends and insert them into ports.
period: Dec 2026
tags: [Real robot, Imitation learning, GR00T, Teleoperation, Calibration]
repo: https://github.com/danielamrh/forgis_hackathon_tokenized_five
order: 4
highlights:
  - Gamepad teleoperation and episode recording for demonstrations.
  - Camera-to-base calibration by touching a board with the tool (1.4 mm mean error).
  - Mission script combining a learned grasping policy with taught poses.
---

Team **Tokenized Five** at the Forgis × NVIDIA Physical AI Hackathon (DARE Campus, Schlieren).

## Task

Pick both ends of a cable from a board and insert them autonomously: SFP into a network card, SC into an SC port.

## My part

- Keyboard and gamepad teleoperation with recording of success / failure episodes.
- Extrinsic calibration of the wrist camera by touching known board points (1.4 mm mean touch error).
- Training setup for a GR00T N1.7 policy with several task prompts, plus a mission script that chains policy grasps and taught moves.
- Debugging the real cell: gripper protective stops, a collision, relabelling mis-labelled episodes.

## Honest result

On the real arm, grasping, pulling and carrying worked. Insertion was never confirmed by a click, and both ports were not completed in one run.
