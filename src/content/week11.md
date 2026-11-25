---
title: Week 11 — Design Work 
date: Nov 22 – Nov 28, 2026
members: Asa Littlejohn, Shabd Gupta, Anna Levonyan, Brendan Chharawala
---

## Nov. 15, 2026 — Shabd Gupta

During this session, I began working posture detection and created a prototype.

- Tried different vision models - google mediapipe and YOLOv11 pose to test pose detection from mono camera input.
- Tested based on accuracy, and latency. Decided to use Yolo model, create a pipeline to score posture at any given point and detect slouching.
- Learned about TensorRT and how it can be used, still need to compile for it.
