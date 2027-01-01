<div align="center">
  <a href="https://www.meriemlmoubariki.pro/"><picture><source media="(max-width: 650px)" srcset="./assets/profile/identity-mobile.svg"><img width="100%" src="./assets/profile/identity.svg" alt="Meriem Lmoubariki · AI Engineer &amp; Researcher · Embedded Systems &amp; Robotics"></picture></a>
  <br>
  <a href="https://www.meriemlmoubariki.pro/work/sova"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/intro.svg"><img width="88%" src="./assets/profile/intro.svg" alt="I build AI that speaks Darija. I build AI infrastructure for universities. My glasses read signs aloud."></picture></a>
  <br>
  <a href="https://github.com/myriamlmiii/sova-smart-glasses"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/vision.svg"><img src="./assets/profile/vision.svg" alt="Computer vision · SOVA"></picture></a>
  <a href="https://myriamlmiii.github.io/myriamlmiii/meetings/"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/agents.svg"><img src="./assets/profile/agents.svg" alt="AI agents · Meeting Intelligence"></picture></a>
  <a href="https://github.com/myriamlmiii/iot-smart-temperature-humidity-monitor"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/embedded.svg"><img src="./assets/profile/embedded.svg" alt="Embedded systems · Raspberry Pi monitor"></picture></a>
  <a href="https://myriamlmiii.github.io/myriamlmiii/robotics/"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/robotics.svg"><img src="./assets/profile/robotics.svg" alt="Robotics · Robot simulator"></picture></a>
  <h3>Al Akhawayn University · Morocco</h3>
  <p><a href="#university-ai-infrastructure"><strong>University AI infrastructure</strong></a> · <a href="./WORKFLOWS.md">15 workflows</a> · <a href="./PROJECTS.md">Projects</a> · <a href="https://myriamlmiii.github.io/myriamlmiii/">Live demos</a></p>
  <p>Arabic · French · English<br>Open to full-time AI engineering roles and international relocation</p>
  <a href="https://www.meriemlmoubariki.pro/"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/portfolio.svg"><img src="./assets/profile/portfolio.svg" alt="Portfolio"></picture></a>
  <a href="https://www.linkedin.com/in/meriem-lmoubariki-591710351/"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/linkedin.svg"><img src="./assets/profile/linkedin.svg" alt="LinkedIn"></picture></a>
  <a href="mailto:m.lmoubariki@aui.ma"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/email.svg"><img src="./assets/profile/email.svg" alt="Email"></picture></a>
</div>

## 🏆 [SOVA · AI smart glasses](https://www.meriemlmoubariki.pro/work/sova)

[**Joint 1st place, Most Innovative Capstone Project**](https://aui.ma/news/human-intelligence-meets-ai-at-the-first-aui-innovation-fair) · AUI Innovation Fair, Fall 2026

<p align="center">
  <a href="https://www.meriemlmoubariki.pro/work/sova"><img width="49%" src="https://raw.githubusercontent.com/myriamlmiii/sova-smart-glasses/main/hardware/sova-in-use.jpg" alt="Meriem wearing SOVA. Open the case study."></a>
  <a href="https://github.com/myriamlmiii/sova-smart-glasses/blob/main/hardware/sova_glasses.stl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/myriamlmiii/sova-smart-glasses/main/hardware/sova-turntable.jpg"><img width="49%" src="https://raw.githubusercontent.com/myriamlmiii/sova-smart-glasses/main/hardware/sova-turntable.webp" alt="360° render of my SOVA frame. Inspect the 3D model."></picture></a>
</p>

**<span dir="rtl" lang="ary">شنو مكتوب هنا؟</span>** &nbsp; *What’s written here?*

I built SOVA for blind and low-vision users who want to ask that question in Moroccan Darija or English. I designed and 3D printed the frame, connected it to a Raspberry Pi and wrote the voice assistant. An urgent warning can interrupt SOVA mid-sentence.

On a replay of **420 requests** with synthetic speech and recorded frames, I raised the share SOVA handled from **73% to 93%**. I fixed 84 cases and kept all 307 previous successes.

<a href="https://github.com/myriamlmiii/sova-smart-glasses#performance"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/replay.svg"><img width="100%" src="./assets/profile/replay.svg" alt="420 requests grouped by outcome. 307 succeeded in both runs, 84 were fixed, and 29 still failed."></picture></a>

[**Watch the 34-second demo**](https://github.com/myriamlmiii/sova-smart-glasses/blob/main/demo.mp4) · [Architecture and results](https://github.com/myriamlmiii/sova-smart-glasses) · [Inspect the 3D frame](https://github.com/myriamlmiii/sova-smart-glasses/blob/main/hardware/sova_glasses.stl) · [Try the audio queue](https://myriamlmiii.github.io/myriamlmiii/#sova) · [Case study](https://www.meriemlmoubariki.pro/work/sova)

## University AI infrastructure

At Al Akhawayn University, I built a tutor that cites the slide it used and a support system that hands uncertain requests to staff.

### [Calculus II tutor](https://github.com/myriamlmiii/aui-calculus-rag-assistant)

I designed the tutor for **600 students**. It retrieves OneNote passages through Microsoft Graph, combines keyword and vector search, and ranks the results before answering. The university deployment had **325 automated tests**.

Try searching for **“expansion”** in the public demo. The word never appears on the slides. Adding “Taylor” to the search finds slide C03.

<a href="https://github.com/myriamlmiii/aui-calculus-rag-assistant#run-a-citation-check"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/calculus.svg"><img width="100%" src="./assets/profile/calculus.svg" alt="In the synthetic example, expansion retrieves slide C03 through the alias Taylor. The graph compares sine with its cubic Taylor polynomial near zero."></picture></a>

[Run the SQLite search](https://github.com/myriamlmiii/aui-calculus-rag-assistant#run-a-citation-check) · [Compare both retrieval methods](https://github.com/myriamlmiii/aui-calculus-rag-assistant#evaluation) · [See the university architecture](https://github.com/myriamlmiii/aui-calculus-rag-assistant#application-architecture)

### [Student support agents](https://github.com/myriamlmiii/aui-customer-center-agents)

The original system automated **20 email responses** and saved **3 hours a day**. In the public example, an installment question gets a draft with a source. A refund exception goes to staff because the billing note doesn’t cover it.

[Replay a duplicate delivery](https://github.com/myriamlmiii/aui-customer-center-agents#replay-a-duplicate-delivery) · [See what happens when two staff members claim one ticket](https://github.com/myriamlmiii/aui-customer-center-agents/blob/main/test_handoff.py)

Both examples run offline with Python and synthetic data.

## Open source

| Project | What I submitted | Status |
| --- | --- | --- |
| [Microsoft VS Code](https://github.com/microsoft/vscode/pull/355028) | Keeps a color's exact transparency when the picker switches from hex to RGBA or HSLA | Open PR |
| [ROS 2 message_filters](https://github.com/ros2/message_filters/pull/381) | Prevents a stall when two incoming messages share a timestamp | Open PR |
| [Home Assistant intents](https://github.com/OHF-Voice/intents/pull/4510) | Lets people send a robot vacuum to its charger in Moroccan Darija | Open PR |
| [PythonRobotics](https://github.com/AtsushiSakai/PythonRobotics/pull/1563) | Finds the lowest cost route in the wavefront coverage planner | Open PR |
| [Darija Open Dataset](https://github.com/darija-open-dataset/dataset/pull/220) | Adds 50 English translations. A [second PR](https://github.com/darija-open-dataset/dataset/pull/221) counts four files the dashboard skipped | 2 open PRs |
| [NVDA screen reader](https://github.com/nvaccess/nvda/pull/21359#pullrequestreview-6534689883) | Reproduced a reading order problem in mixed Arabic and English text. [Run the 60-layout test](./research/ocr/README.md) | Code review |

[11 more Darija translation drafts](./DODA.md) · [Live pull request status](https://github.com/search?q=is%3Apr+author%3Amyriamlmiii+-user%3Amyriamlmiii&type=pullrequests)

## Meeting Intelligence · UFV, Canada

At the University of the Fraser Valley, I studied who spoke when using **pyannote.audio** and the **AMI Meeting Corpus**. In my follow-up prototype, four rule-based agents turn a timestamped transcript into draft meeting notes.

<a href="https://myriamlmiii.github.io/myriamlmiii/meetings/"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/meeting.svg"><img width="100%" src="./assets/profile/meeting.svg" alt="Sample meeting with three speakers. Leo’s conditional offer goes to review. Maya gets the task she accepted."></picture></a>

At **00:33**, Leo says “I can help if my calendar clears.” The agents flag his offer for review. Seven seconds later, Maya promises to send the draft by Friday. Her name and deadline go into the notes.

[**Explore the sample meeting**](https://myriamlmiii.github.io/myriamlmiii/meetings/) · [Meeting workflow](./WORKFLOWS.md#meeting-intelligence--canada)

## Embedded systems and robotics

<a href="https://myriamlmiii.github.io/myriamlmiii/robotics/"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/drive.svg"><img width="100%" src="./assets/profile/drive.svg" alt="Six seconds of a two-wheel robot running straight, turning and spinning in place. Select to change wheel speeds."></picture></a>

| Experiment | What to try |
| --- | --- |
| [Two-wheel robot](https://myriamlmiii.github.io/myriamlmiii/robotics/) | Reverse one wheel to spin in place. Vary the axle width to change the turn radius. [Motion model](./docs/robotics/drive.mjs) |
| [Raspberry Pi climate monitor](https://github.com/myriamlmiii/iot-smart-temperature-humidity-monitor) | [Replay a missing DHT11 sample](https://myriamlmiii.github.io/myriamlmiii/#climate) and see how the display handles it. |
| [DC motor build](https://github.com/myriamlmiii/electromagnetism-motor-applied-physics) | [Turn the coil](https://myriamlmiii.github.io/myriamlmiii/#motor) to explore the relationship between angle and torque. |

## Selected projects

| Project | Engineering work |
| --- | --- |
| [KMUTT virtual screening](https://github.com/myriamlmiii/kmutt-aromatase-virtual-screening) | Screened **51,837 compounds**. The research summary includes an aggregate notebook and a reported **0.978 ROC AUC**. |
| [U-Investors deal flow](https://github.com/myriamlmiii/u-investors-deal-flow-architecture) | Ten agents helped cut file review time from **30 to 5 minutes** across a pipeline of **575 internal and 2,000 external startups**. |
| [LLM and RAG evaluation toolkit](https://github.com/myriamlmiii/llm-and-rag-evaluation-toolkit) | Score retrieval, abstention and handoffs in Python. Includes sample cases and regression tests. |
| [Post-quantum signature lab](https://github.com/myriamlmiii/pq-signature-lab) | Lamport, Winternitz and Merkle signatures built from scratch and measured against ECDSA and Ed25519. |

## Tech stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=python,pytorch,tensorflow,sklearn,opencv,raspberrypi,ts,react,fastapi,postgres,docker,linux&theme=dark&perline=6" alt="Python, PyTorch, TensorFlow, scikit-learn, OpenCV, Raspberry Pi, TypeScript, React, FastAPI, PostgreSQL, Docker and Linux">
</p>

**Vision and speech** · YOLO, Whisper with LoRA, Piper TTS<br>
**Agents and retrieval** · FAISS, Qdrant, BM25, n8n

## Predictive maintenance at Noor Ouarzazate

<a href="https://doi.org/10.21741/9781644904091-28"><img align="left" width="36%" src="./assets/noor-iii.jpg" alt="Photograph of the Noor III solar tower in Ouarzazate by Marc Lacoste"></a>

I analyzed **18 months** of operating logs from **7,400 heliostats**, the mirrors that track the sun at Morocco’s Noor solar complex.

In my ICEF 2026 study, a **spiking neural network** predicted failures **48 to 72 hours** in advance with **91.3% accuracy**. I used **quantum-inspired optimization** to schedule maintenance. The study reported a **32% reduction in costs**.

[Read the ICEF 2026 paper](https://doi.org/10.21741/9781644904091-28)

<br clear="left">
<sub><a href="https://commons.wikimedia.org/wiki/File:Ouarzazate_Power_Station_Noor_III_Solar_Tower.jpg">Noor III solar tower</a> by Marc Lacoste, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, resized</sub>

<a href="https://myriamlmiii.github.io/myriamlmiii/#noor"><picture><source media="(max-width: 710px)" srcset="./assets/profile/mobile/forecast.svg"><img width="100%" src="./assets/profile/forecast.svg" alt="Synthetic example. Mirrors A and C have 60 and 72 hours of warning. Mirror B has only 12 hours. Adjust the timings in the lab."></picture></a>

The [Python example](./research/noor/README.md) uses synthetic alerts. Move a warning in the [simulator](https://myriamlmiii.github.io/myriamlmiii/#noor) to see when it falls outside the 48 to 72 hour window.

## Awards and competitions

<p align="center">
  <img width="100%" src="./assets/awards.svg" alt="Joint first for SOVA at AUI Innovation Fair 2026, first for AgriVerse at UFV Ideation Jam 2025, second at ALX × AUI Data Analytics Hackathon 2025">
</p>

I also won the UFV Energy Hackathon in 2024. Other team projects include [Connect](https://github.com/myriamlmiii/connect-cih-hackathon) for the CIH hackathon and our L’Oréal Brandstorm entry.

## What I’m testing

- Which Darija phrases does SOVA still miss when someone asks a familiar question in a new way?
- When should a retrieval assistant send a request to a person? [Run the evaluation](https://github.com/myriamlmiii/llm-and-rag-evaluation-toolkit)

## Contact

<p align="center">
  <a href="https://www.linkedin.com/in/meriem-lmoubariki-591710351/">LinkedIn</a> ·
  <a href="https://www.meriemlmoubariki.pro/">Portfolio</a> ·
  <a href="mailto:m.lmoubariki@aui.ma">m.lmoubariki@aui.ma</a> ·
  <a href="https://myriamlmiii.github.io/myriamlmiii/">Interactive lab</a> ·
  <a href="./PROJECTS.md">More projects</a>
</p>
