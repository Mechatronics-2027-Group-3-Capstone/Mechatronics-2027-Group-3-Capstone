---
title: Week 12 — FDP
date: Nov 29 – Dec 5, 2026
members: Asa Littlejohn, Shabd Gupta, Anna Levonyan, Brendan Chharawala
---

## Nov. 29, 2026 — Brendan Chharawala

FDP preparation.

- Wrote a two-page summary of the math behind the evaluation numbers after Shabd asked where they come from. It labels each value as datasheet, bench test, simulation or assumption.
- Simulated the lamp in MuJoCo using the CAD masses and motor limits. In the dance motion, peak torque was 35% of stall and the balance point stayed within 49% of the foot radius.

![MuJoCo model: visual, collision shapes and joints](images/2026-11-29-mujoco.png)

- Rendered and edited the ELLA video, showing the lamp in a dorm, library, office and living room.
- Shared the original 45-slide deck with Anna as source material and revised the slides.

## Nov. 29, 2026 — Anna, Asa, Brendan, Shabd

FDP preparation.

- Asa moved the deck to Google Slides so everyone can edit it. The plan was one more round of feedback, then final edits by hand.
- Anna proposed speaking times based on the rubric weights. Software was cut to about 2 minutes, and Anna and Asa agreed to split electrical at 1.5 minutes each.
- Asa and Shabd planned to present the evaluation together and to meet before the group to divide it up.
- Anna is adding the MCU and buck converter selection and a top-level schematic. Asa is adding more electrical design detail and photos of the capacitive touch test.
- Asa added slides for photos of the serial link, posture detection and motor tests. Shabd will provide what is available, and the serial link setup will be recreated for a photo.


## Nov. 29, 2026 - Anna Levonyan

During this session, I completed the electrical design section and need identification of the FDP.

- I revisited the maximum power calculations and added the appropriate voltage rails, current draws, and max power draws to the power system overview 
- I created a top-level schematic of the lighting PCB to show how the different subsystems and components interact
- I also added an overview of the lighting PCB and main design decisions into the slideshow
- Create my script and practiced delivering my slides

## Nov. 30, 2026 - Anna Levonyan

During this session, I began working on the final design report.

- I added the MCU selection process, buck converter selection process, power overview, and other design decisions and tradeoffs that were made to the main document


## Dec. 3-5, 2026 - Shabd Gupta

During multiple sessions, I worked on writing the SW design part of the report.

- Created figures (plots, flow diagrams, etc.) as needed.
- Consolidated design for FW for LED and Motor board, and jetson application.
