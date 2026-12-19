---
title: How robust are visuomotor imitation policies to visual shift?
summary: Stress-testing ACT policies in the ALOHA simulator with 11 visual perturbations, comparing encoders, and tracing a hidden shortcut — the policy leans on shadows.
period: 2026
tags: [Imitation learning, Computer vision, ACT, LeRobot, DINOv2, PyTorch]
repo: https://github.com/danielamrh/act-visual-robustness
order: 1
highlights:
  - Reproduced the pretrained ACT checkpoint (83.4 % vs. 83.0 % reported) and trained an own baseline.
  - Perturbation suite with 11 visual factors × 4 levels, plus feature/action-shift probes and occlusion maps.
  - Pre-registered predictions; training on shadow-free paired demos made the policy fully robust to removed shadows.
---

A self-study final project for Stanford CS231n, done in a research style: **reproduce → analyse → own modification**.

## Question

ACT policies solve the ALOHA *transfer cube* task well in clean conditions. How much of that survives changes in lighting, camera pose, noise, distractors or background — and *why* do they fail?

## What I did

- **Baseline.** Reproduced the public checkpoint and trained an own ACT baseline with LeRobot on free Colab / Kaggle GPUs (resumable training, chunked evaluation).
- **Perturbation suite.** 11 visual-only factors at 4 strength levels, evaluated per policy.
- **Encoder comparison.** ResNet-18 vs. frozen and fine-tuned DINOv2. Frozen DINOv2 was distracted by objects and background; fine-tuning overfit.
- **Probes.** Feature shift and action shift via action replay, occlusion maps, cross-attention.
- **Own modifications.** Standard augmentation, a shadow-editing augmentation, and finally re-rendered shadow-free demonstrations.

## Key finding

Shadows act as a **shortcut** shared by several weaknesses. Policies trained with shadow-free paired demonstrations kept 100 % of their success with shadows removed and also became robust to strong noise / JPEG artefacts — a result the earlier augmentation approach did not achieve.

See the repository README for all numbers, figures and limitations.
