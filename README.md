<p align="center">
  <a href="https://www.meriemlmoubariki.pro/"><img width="100%" src="./assets/motion/atlas.svg" alt="Meriem Lmoubariki · AI Engineer and Researcher · Morocco"></a>
</p>

<p align="center">
  <a href="https://www.meriemlmoubariki.pro/"><strong>Portfolio</strong></a> &nbsp; · &nbsp;
  <a href="https://myriamlmiii.github.io/myriamlmiii/"><strong>Interactive lab</strong></a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/meriem-lmoubariki-591710351/"><strong>LinkedIn</strong></a> &nbsp; · &nbsp;
  <a href="mailto:m.lmoubariki@aui.ma"><strong>Email</strong></a>
</p>

<p align="center">
  Computer vision · Speech AI · Embedded systems · Robotics<br>
  <sub>Al Akhawayn University · Morocco · Open to full-time AI engineering roles and international relocation</sub>
</p>

## [SOVA](https://github.com/myriamlmiii/sova-smart-glasses) · Smart glasses that speak Darija

**<span dir="rtl" lang="ary">شنو مكتوب هنا؟</span>** &nbsp; *What’s written here?*

I designed and 3D printed the frame and connected it to a Raspberry Pi. The glasses read signs and describe scenes for blind and low-vision users in Moroccan Darija and English. An urgent warning can interrupt a description mid-sentence.

<p align="center">
  <a href="https://www.meriemlmoubariki.pro/work/sova"><img width="49%" src="https://raw.githubusercontent.com/myriamlmiii/sova-smart-glasses/main/hardware/sova-in-use.jpg" alt="Meriem wearing SOVA. Open the case study."></a>
  <a href="https://github.com/myriamlmiii/sova-smart-glasses/blob/main/hardware/sova_glasses.stl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/myriamlmiii/sova-smart-glasses/main/hardware/sova-turntable.jpg"><img width="49%" src="https://raw.githubusercontent.com/myriamlmiii/sova-smart-glasses/main/hardware/sova-turntable.webp" alt="360° render of my SOVA frame. Inspect the 3D model."></picture></a>
</p>

[**Joint first place, Most Innovative Capstone Project**](https://aui.ma/news/human-intelligence-meets-ai-at-the-first-aui-innovation-fair) · AUI Innovation Fair 2026

I replayed **420 bilingual requests** using synthetic speech and recorded frames. SOVA handled **93%**, up from **73%**. My fixes resolved 84 more requests without losing any of the original 307. [See the replay and held-out results](https://github.com/myriamlmiii/sova-smart-glasses#performance).

[**Watch the 34-second demo**](https://github.com/myriamlmiii/sova-smart-glasses/blob/main/demo.mp4) · [Try the audio queue](https://myriamlmiii.github.io/myriamlmiii/#sova) · [Inspect the 3D frame](https://github.com/myriamlmiii/sova-smart-glasses/blob/main/hardware/sova_glasses.stl) · [Read the case study](https://www.meriemlmoubariki.pro/work/sova)

## Try my experiments

<p align="center">
  <a href="https://myriamlmiii.github.io/myriamlmiii/robotics/"><img width="32%" src="./assets/motion/drive.svg" alt="Run the two-wheel robot simulator"></a>
  <a href="https://myriamlmiii.github.io/myriamlmiii/meetings/"><img width="32%" src="./assets/motion/talk.svg" alt="Inspect the meeting agents’ notes"></a>
  <a href="https://myriamlmiii.github.io/myriamlmiii/#noor"><img width="32%" src="./assets/motion/solar.svg" alt="Test a solar maintenance forecast"></a>
</p>

- [**Robot simulator**](https://myriamlmiii.github.io/myriamlmiii/robotics/) · Reverse one wheel to spin in place. Increase the axle width and see how the turn changes. [Motion model](./docs/robotics/drive.mjs)
- [**Meeting agents**](https://myriamlmiii.github.io/myriamlmiii/meetings/) · “I can help if my calendar clears.” See why my agents flag that line for review and leave the task unassigned. This prototype grew out of my speaker diarization research at UFV in Canada.
- [**Solar forecast**](https://myriamlmiii.github.io/myriamlmiii/#noor) · Move a warning closer to a simulated mirror failure. Does the maintenance team still have time to act?

[All experiments](https://myriamlmiii.github.io/myriamlmiii/) · [15 project workflows](./WORKFLOWS.md) · [Project index](./PROJECTS.md)

## Open source

| Project | My contribution | Status |
| --- | --- | --- |
| Microsoft VS Code | Preserve color transparency when switching between hex, RGBA and HSLA. | [Open PR](https://github.com/microsoft/vscode/pull/355028) |
| ROS 2 | Prevent a queue from stalling when sensor messages share a timestamp. | [Open PR](https://github.com/ros2/message_filters/pull/381) |
| Home Assistant | Recognize Moroccan Darija requests to send a robot vacuum to its charger. | [Open PR](https://github.com/OHF-Voice/intents/pull/4510) |
| PythonRobotics | Compute minimum-cost routes for a robot covering an area. | [Open PR](https://github.com/AtsushiSakai/PythonRobotics/pull/1563) |
| Darija Open Dataset | Add [50 English translations](https://github.com/darija-open-dataset/dataset/pull/220) and [fix the dashboard count](https://github.com/darija-open-dataset/dataset/pull/221). | 2 open PRs |
| NVDA screen reader | Reproduced a reading order issue with Arabic and English. [Run the 60-layout test](./research/ocr/README.md). | [Code review](https://github.com/nvaccess/nvda/pull/21359#pullrequestreview-6534689883) |

[Check live PR status](https://github.com/search?q=is%3Apr+author%3Amyriamlmiii+-user%3Amyriamlmiii&type=pullrequests) · [Darija translation log](./DODA.md)

## Research at Noor Ouarzazate

**How early can we spot a failing solar mirror?** I studied 18 months of operating logs from **7,400 heliostats** in Morocco. My spiking neural network predicted failures **48 to 72 hours** ahead with 91.3% accuracy. The study reported a 32% reduction in maintenance costs using quantum-inspired scheduling.

[ICEF 2026 paper](https://doi.org/10.21741/9781644904091-28) · [Run the warning-time evaluation in Python](./research/noor/README.md)

## Selected engineering work

| Project | What I built |
| --- | --- |
| [Calculus II tutor](https://github.com/myriamlmiii/aui-calculus-rag-assistant) | A retrieval assistant designed for **600 students**. Answers cite lecture notes. The university deployment had **325 automated tests**. |
| [U-Investors](https://github.com/myriamlmiii/u-investors-deal-flow-architecture) | A ten-agent workflow that cut startup file review from **30 minutes to 5**. |
| [AUI customer center](https://github.com/myriamlmiii/aui-customer-center-agents) | Automated 20 email responses and saved **3 hours a day**. The public demo shows when a person takes over. |
| [KMUTT virtual screening](https://github.com/myriamlmiii/kmutt-aromatase-virtual-screening) | Screened **51,837 compounds** in Bangkok. The study reported a **0.978 ROC AUC**. |
| [RAG evaluation toolkit](https://github.com/myriamlmiii/llm-and-rag-evaluation-toolkit) | Python tests for retrieval quality and decisions to answer, abstain or ask a person for help. |

<details>
<summary><strong>More hardware, experiments and competitions</strong></summary>

- [Raspberry Pi climate monitor](https://github.com/myriamlmiii/iot-smart-temperature-humidity-monitor) · [Replay a missing sensor reading](https://myriamlmiii.github.io/myriamlmiii/#climate).
- [DC motor](https://github.com/myriamlmiii/electromagnetism-motor-applied-physics) · [Rotate the coil](https://myriamlmiii.github.io/myriamlmiii/#motor) to see how torque changes.
- [Post-quantum signature lab](https://github.com/myriamlmiii/pq-signature-lab) · A collection of signature implementations and measurements.
- **First place** at the UFV Community Ideation Jam with AgriVerse in 2025 and the UFV Energy Hackathon in 2024.
- **Second place** at the ALX × AUI Data Analytics Hackathon in 2025.
- Other team projects include [Connect for the CIH hackathon](https://github.com/myriamlmiii/connect-cih-hackathon) and L’Oréal Brandstorm.

</details>

## Tools I use

<img src="./assets/motion/night-train.svg" width="100%" alt="Python, PyTorch, OpenCV, FastAPI, SQL, Docker, TypeScript and Next.js on a night train through the mountains">

**Vision and speech** · Python, PyTorch, OpenCV, YOLO, Whisper, LoRA, Piper TTS, Raspberry Pi<br>
**Retrieval and applications** · FAISS, Qdrant, BM25, FastAPI, PostgreSQL, Docker, TypeScript, Next.js

<p align="center">
  Arabic · French · English<br>
  <a href="mailto:m.lmoubariki@aui.ma">m.lmoubariki@aui.ma</a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/meriem-lmoubariki-591710351/">LinkedIn</a> &nbsp; · &nbsp;
  <a href="https://www.meriemlmoubariki.pro/">meriemlmoubariki.pro</a>
</p>
