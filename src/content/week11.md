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

## Nov. 22, 2026 — Brendan Chharawala

During this session, I finished the print layout and wrote an assembly guide.

- Merged the charcoal, orange and TPU parts onto one 34-piece plate, with a filament slot set for each part.
- Added printable mock servos (2x ST3235, 4x CF12-6) so we can test-fit the arm.
- Wrote a 38-step assembly guide covering the parts, servo setup, wiring and first power-up.

![Combined print plate with mock servos](images/2026-11-22-print-plate.png)

## Nov. 25, 2026 — Anna, Asa, Brendan, Shabd

Wednesday group meeting.

- FDP plan: everyone writes their points in the shared document, then we build the slides and practice over the weekend.
- Brendan finished the 3D printing, and the motors came in.
- Shabd is working on FDP points and posture detection.
- Anna added the MCU selection points and will place her components on the board.
- Asa still has FDP points, LED placement and camera placement to work out.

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

## Nov. 26, 2026 — Brendan Chharawala

- Reviewed the lighting PCB schematic and shared a list of concerns for Anna and Asa to check. Follow-ups included a missing TVS diode, which Anna will add, and reverse polarity protection, where Asa suggested a PMOS to avoid a diode's voltage drop.

## Nov. 27, 2026 — Brendan Chharawala

- Wrote the mechanical design notes for the FDP: design and analysis, motor selection, number of links, materials, the fibreboard prototype and torque feedback, with renders and diagrams.

## Nov. 27, 2026 — Anna, Asa, Brendan, Shabd

Friday group meeting.

- Planned a work session for Saturday, Nov. 28 to get the FDP slides done early and then practice.

## Nov. 27, 2026 — Asa Littlejohn

During this session, I continued some work on the LED board.

- Added some M3 mounting holes and placed them on the board.
- Added some testpoints and placed them on the board, will also dicuss with Anna about which ones are needed or not.

## Nov. 28, 2026 - Anna Levonyan

During this session, I added some reverse polarity and ESD protection to the lighting PCB.
- For reverse polarity protection, I explored two different options: using a dedicated reverse polarity protection IC with an NMOS, or using a basic circuit with a PMOS, diode, and resistor. Option 2 was simpler and better suited to this low-power implementation, so I added the circuit shown in the image below. For the PMOS, I selected AO3401A because of the balance of low Rds and small package size. For the zener diode, I selected BZT52C10-7-F.

![Reverse Polarity Protection Circuit](images/reverse_polarity_protection_circuit.png)

- Then, for ESD protection, the diode will sit on the 14V rail, so ideally it needs to have a reverse standoff voltage slightly higher than that. To help determine the max clamping voltage, I created the below table:

![Max Voltages](images/esd_protection_table.png)

- So, ideally, we need a component with a max clamping voltage <= 21 V. Note that it is very hard to meet both of the above specifications. I ended up choosing SMBJ15CA, with a standoff voltage of 15 V, and a max clamping voltage 24.4 V, which is close enough.
 
## Nov. 28, 2026 — Shabd Gupta

FDP and report

- Worked on creating a diagram for the SW design
![SW Diagram](images/SWarchDia.png)

## Nov. 28, 2026 — Brendan Chharawala

During this session, I prepared for assembly and worked on the FDP.

- Rebuilt the assembly guide as 38 picture steps with labelled parts, an inventory of all 21 sheet parts and 25 printed parts, and the screws needed at each step.

![v4 full assembly](images/2026-11-28-v4-assembly.png)

- Made one laser layout of the 11 flat parts at their real thickness.
- Laid out 3 print plates with prototype versions of the sheet metal and purchased parts. Reinforced the bends with fillets and gussets where there was room, and checked that the added material doesn't touch other parts or narrow any holes.

![Print plate of prototype sheet metal and purchased parts](images/2026-11-28-prototype-plate.png)

- Put together the first FDP slide deck and renders and sent them to the group for slide-by-slide feedback. A longer 45-slide version was kept as backup.
- Simulated and analysed motor loads, tipping and collision stopping for the FDP. These are predictions only, since nothing has been tested on the full system yet:
    - The arm's light reaches 0.81 m, but the head itself only reaches 0.41 m, short of 0.5 m.
    - Our first collision stop rule falsely stopped the arm in 16 of 18 simulated dance runs. A momentum observer had 0 of 18, but neither reduces the first impact, so speed has to be limited.
    - A steady 4 N push at the head would tip the lamp in its worst pose.
- Made Altium symbols, footprints and 3D models for the capacitor Anna requested (ECA-1HHG220B). They still need to be opened and checked in Altium.

## Nov. 28, 2026 — Anna, Asa, Brendan, Shabd

Work session.

- Planned for assembly, PCB routing and FDP slides in the electronics room.
- Anna checked whether the programming header needs to be swapped for one that fits our ST-Link.
- Brendan and Asa picked up fasteners for the assembly.
- Brendan shared the first version of the FDP slides for feedback.
