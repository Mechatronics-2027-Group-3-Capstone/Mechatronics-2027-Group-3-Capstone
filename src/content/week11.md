---
title: Week 12 — Design Work & FDP
date: Nov 22 – Nov 28, 2026
members: Asa Littlejohn, Shabd Gupta, Anna Levonyan, Brendan Chharawala
---

## Nov. 15, 2026 — Shabd Gupta

During this session, I began working posture detection and created a prototype.

- Tried different vision models - google mediapipe and YOLOv11 pose to test pose detection from mono camera input.
- Tested based on accuracy, and latency. Decided to use Yolo model, create a pipeline to score posture at any given point and detect slouching.
- Learned about TensorRT and how it can be used, still need to compile for it.

## Nov. 25, 2026 — Anna Levonyan

During this session, I placed the remaining components on the lighting PCB.

- Used best practices for placing the buck converter, MCU, etc., alongside notes from the reference design
- Planning on placing a 3.3V pour along the edge of the board for this placement to work


## Nov. 26, 2026 — Anna Levonyan

During this session, I added bullet points/talking points to the FDP document for the electrical design and problem definition components.

- Added MCU selection process and buck converter component calculations
- Added notes to briefly re-describe our problem definition, including: pain points, constraints, criteria, objectives

## Nov. 26, 2026 — Shabd Gupta

During this session, I added bullet points/talking points to the FDP document for the software design part.

- Worked on defining software architecture
- Worked on defining behaviour, FW setup, communication setup.

## Nov. 27, 2026 — Asa Littlejohn

During this session, I continued some work on the LED board.

- Added some M3 mounting holes and placed them on the board.
- Added some testpoints and placed them on the board, will also dicuss with Anna about which ones are needed or not.

## Nov. 28, 2026 — Shabd Gupta

FDP and report

- Worked on creating a diagram for the SW design
![SW Diagram](images/SWarchDia.png)
