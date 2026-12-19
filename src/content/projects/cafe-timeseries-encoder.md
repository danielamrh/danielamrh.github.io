---
title: Frozen time-series encoder for the CAFE benchmark
summary: Improving a frozen MantisV2 encoder on 46 classification, anomaly and forecasting datasets — with an own dev suite so the benchmark is never used for tuning.
period: Dec 2026 – ongoing
tags: [Time series, Foundation models, Kaggle, PyTorch, Evaluation]
order: 5
highlights:
  - Own development suite of non-benchmark datasets with a decision rule fixed in advance.
  - "Added level-statistics readouts to MantisV2: 0.7255 → 0.7396 overall score."
  - Rank 3 on the public CAFE board at the time of writing.
---

Kaggle challenge **Hidden Dynamics 01 – CAFE**: a frozen encoder is scored on 46 datasets (classification, anomaly detection, forecasting-error).

## Approach

1. Baseline with MantisV2 (synthetic-only pre-training, to avoid overlap with benchmark data).
2. A separate dev suite (industrial and simulated time series) and a rule fixed beforehand: a variant must gain on forecasting-error without losing on classification / anomaly, and then hold on a confirm split.
3. Combine the encoder with compact level statistics per channel; continued pre-training on synthetic data is in progress.

The repository is private while the challenge runs.
