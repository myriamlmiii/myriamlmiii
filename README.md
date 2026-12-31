<div align="center">
  <img width="100%" src="./assets/engineering.svg" alt="Meriem Lmoubariki · AI Engineer &amp; Researcher · Embedded Systems &amp; Robotics">
  <br>
  <img src="https://komarev.com/ghpvc/?username=myriamlmiii&label=PROFILE+VIEWS&color=6954db&style=for-the-badge" alt="Profile views">
  <br>
  <img width="88%" src="./assets/interests.svg" alt="Hi, I’m Meriem from Morocco. I build AI that speaks Darija.">
  <br>
  <img src="https://img.shields.io/badge/Computer_Vision-2563EB?style=for-the-badge&logo=opencv&logoColor=white" alt="Computer vision">
  <img src="https://img.shields.io/badge/AI_Agents-8338EC?style=for-the-badge&logo=langchain&logoColor=white" alt="AI agents">
  <img src="https://img.shields.io/badge/Embedded_Systems-B51659?style=for-the-badge&logo=raspberrypi&logoColor=white" alt="Embedded systems">
  <img src="https://img.shields.io/badge/Robotics-046D76?style=for-the-badge&logo=probot&logoColor=white" alt="Robotics">
  <h3>Al Akhawayn University · Morocco</h3>
  <p><a href="./WORKFLOWS.md"><strong>15 project workflows</strong></a> · <a href="https://myriamlmiii.github.io/myriamlmiii/meetings/">Meeting agents</a> · <a href="https://myriamlmiii.github.io/myriamlmiii/robotics/">Robot simulator</a></p>
  <p>Arabic · French · English<br>Open to full-time AI engineering roles and international relocation</p>
  <a href="https://www.meriemlmoubariki.pro/"><img src="https://img.shields.io/badge/Portfolio-6D4AE6?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio"></a>
  <a href="https://www.linkedin.com/in/meriem-lmoubariki-591710351/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge" alt="LinkedIn"></a>
  <a href="mailto:m.lmoubariki@aui.ma"><img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"></a>
</div>

## 🏆 [SOVA · AI smart glasses](https://www.meriemlmoubariki.pro/work/sova)

**The first Moroccan AI smart glasses, built for visually impaired users.**

[**Joint 1st place, Most Innovative Capstone Project**](https://aui.ma/news/human-intelligence-meets-ai-at-the-first-aui-innovation-fair) · AUI Innovation Fair, Fall 2026

<p align="center">
  <a href="https://www.meriemlmoubariki.pro/work/sova"><img width="44%" src="https://raw.githubusercontent.com/myriamlmiii/sova-smart-glasses/main/hardware/sova-in-use.jpg" alt="Meriem Lmoubariki wearing the SOVA smart glasses, with both cameras at eye level"></a>
  <a href="https://www.meriemlmoubariki.pro/work/sova"><img width="52%" src="https://raw.githubusercontent.com/myriamlmiii/sova-smart-glasses/main/hardware/sova-kit.jpg" alt="SOVA glasses, Raspberry Pi in its red case, battery pack and earbuds"></a>
</p>

I designed and 3D printed the frame, connected a Raspberry Pi and built a voice assistant that reads signs and describes scenes in Moroccan Darija and English.

On a replay of **420 requests**, SOVA went from handling **73% to 93%**. It handled 84 more requests without losing a previously successful case.

[Portfolio case study](https://www.meriemlmoubariki.pro/work/sova) · [Watch the demo](https://github.com/myriamlmiii/sova-smart-glasses/blob/main/demo.mp4) · [Architecture and results](https://github.com/myriamlmiii/sova-smart-glasses) · [3D model](https://github.com/myriamlmiii/sova-smart-glasses/blob/main/hardware/sova_glasses.stl) · [Audio experiment](https://myriamlmiii.github.io/myriamlmiii/#sova)

<a href="./WORKFLOWS.md"><img src="./docs/workflows/sova.svg" width="100%" alt="Camera and speech inputs feed a priority queue. Urgent warnings interrupt narration."></a>

## 🌍 Open Source

| Project | What I submitted | Status |
| --- | --- | --- |
| [Microsoft VS Code](https://github.com/microsoft/vscode/pull/355028) | Keeps a color's exact transparency when the picker switches from hex to RGBA or HSLA | Open PR |
| [ROS 2 message_filters](https://github.com/ros2/message_filters/pull/381) | Stops synchronized messages from stalling when two inputs share a timestamp | Open PR |
| [Home Assistant intents](https://github.com/OHF-Voice/intents/pull/4510) | Lets people send a robot vacuum to its charger in Moroccan Darija | Open PR |
| [PythonRobotics](https://github.com/AtsushiSakai/PythonRobotics/pull/1563) | Finds the lowest cost route in the wavefront coverage planner | Open PR |
| [Darija Open Dataset](https://github.com/darija-open-dataset/dataset/pull/220) | Adds 50 English translations. A [second PR](https://github.com/darija-open-dataset/dataset/pull/221) counts four files the dashboard skipped | 2 open PRs |
| [NVDA screen reader](https://github.com/nvaccess/nvda/pull/21359#pullrequestreview-6534689883) | Reproduced a reading order problem in mixed Arabic and English text. [Run the 60-layout test](./research/ocr/README.md) | Code review |

[11 more Darija translation drafts and my contribution plan](./DODA.md)

## 🇨🇦 Meeting Intelligence · UFV, Canada

**“I can help if my calendar clears.”** Should an agent assign that person a task?

At the University of the Fraser Valley, I studied who spoke when using **pyannote.audio** and the **AMI Meeting Corpus**. I built a follow-up prototype with four rule-based agents for decisions, action items, questions and uncertain commitments. Each draft note links back to a speaker and timestamp. A conditional offer stays unassigned.

[**Explore the sample meeting**](https://myriamlmiii.github.io/myriamlmiii/meetings/) · [Workflow diagrams](./WORKFLOWS.md)

## ⚙️ Embedded systems and robotics

| Experiment | What to try |
| --- | --- |
| [Two-wheel robot](https://myriamlmiii.github.io/myriamlmiii/robotics/) | Reverse one wheel to spin in place. Vary the axle width to change the turn radius. [Motion model](./docs/robotics/drive.mjs) |
| [Raspberry Pi climate monitor](https://github.com/myriamlmiii/iot-smart-temperature-humidity-monitor) | [Replay a missing DHT11 sample](https://myriamlmiii.github.io/myriamlmiii/#climate) and see how the display handles it. |
| [DC motor build](https://github.com/myriamlmiii/electromagnetism-motor-applied-physics) | [Turn the coil](https://myriamlmiii.github.io/myriamlmiii/#motor) to explore the relationship between angle and torque. |

## 🚀 Selected projects

| Project | Engineering work |
| --- | --- |
| [Calculus II RAG assistant](https://github.com/myriamlmiii/aui-calculus-rag-assistant) | Designed for **600 students**. Each answer cites a lecture slide. The original suite has **325 automated tests**. |
| [AUI customer center agents](https://github.com/myriamlmiii/aui-customer-center-agents) | Automated **20 email responses** and saved **3 hours per day**. The public demo shows when an agent hands a request to staff. |
| [KMUTT virtual screening](https://github.com/myriamlmiii/kmutt-aromatase-virtual-screening) | Screened **51,837 compounds**. The research summary includes an aggregate notebook and a reported **0.978 ROC AUC**. |
| [U-Investors deal flow](https://github.com/myriamlmiii/u-investors-deal-flow-architecture) | Ten agents helped cut file review time from **30 to 5 minutes** across a pipeline of **575 internal and 2,000 external startups**. |
| [LLM and RAG evaluation toolkit](https://github.com/myriamlmiii/llm-and-rag-evaluation-toolkit) | Score retrieval, abstention and handoffs in Python. Includes sample cases and regression tests. |
| [Post-quantum signature lab](https://github.com/myriamlmiii/pq-signature-lab) | Lamport, Winternitz and Merkle signatures built from scratch and measured against ECDSA and Ed25519. |

## 🛠️ Tech Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=python,pytorch,tensorflow,sklearn,opencv,raspberrypi,ts,react,fastapi,postgres,docker,linux&theme=dark&perline=6" alt="Python, PyTorch, TensorFlow, scikit-learn, OpenCV, Raspberry Pi, TypeScript, React, FastAPI, PostgreSQL, Docker and Linux">
</p>

**Vision and speech:** YOLO, Whisper with LoRA, Piper TTS<br>
**Agents and retrieval:** FAISS, Qdrant, BM25, n8n

## ☀️ Quantum AI · Predictive maintenance at Noor Ouarzazate

<a href="https://doi.org/10.21741/9781644904091-28"><img align="left" width="36%" src="./assets/noor-iii.jpg" alt="Photograph of the Noor III solar tower in Ouarzazate by Marc Lacoste"></a>

How early can a maintenance crew spot a failing mirror? I analyzed **18 months** of operating logs from **7,400 heliostats** at the solar complex in Morocco.

In my ICEF 2026 study, a **spiking neural network** predicted failures **48 to 72 hours** in advance with **91.3% accuracy**. I used **quantum-inspired optimization** to schedule maintenance. The study reported a **32% reduction in costs**.

[Paper](https://doi.org/10.21741/9781644904091-28) · [Python experiment](./research/noor/README.md) · [Test the warning window](https://myriamlmiii.github.io/myriamlmiii/#noor)

<br clear="left">
<sub><a href="https://commons.wikimedia.org/wiki/File:Ouarzazate_Power_Station_Noor_III_Solar_Tower.jpg">Noor III solar tower</a> by Marc Lacoste, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, resized</sub>

[![Operating logs feed a spiking network. The failure forecast informs quantum-inspired repair planning.](./docs/workflows/noor.svg)](./WORKFLOWS.md)

## 📊 GitHub Activity

<p align="center">
  <img width="95%" src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=myriamlmiii&theme=tokyonight" alt="GitHub contributions over time">
  <img width="47%" src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=myriamlmiii&theme=tokyonight" alt="Repositories by language">
  <img width="47%" src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=myriamlmiii&theme=tokyonight" alt="GitHub statistics">
</p>

### 🏅 Achievements

<p align="center">
  <img width="100%" src="./assets/awards.svg" alt="Joint first for SOVA at AUI Innovation Fair 2026, first for AgriVerse at UFV Ideation Jam 2025, second at ALX × AUI Data Analytics Hackathon 2025">
</p>

**Hackathons and competitions** · 🥇 1st place, UFV Energy Hackathon (2024) · 🥇 1st place, UFV Community Ideation Jam (2025), AgriVerse · 🥈 2nd place, ALX × AUI Data Analytics Hackathon (2025) · [Connect](https://github.com/myriamlmiii/connect-cih-hackathon), built for the CIH hackathon · L'Oréal Brandstorm team project

## 🎯 Current Focus

| Building | Evaluating |
| --- | --- |
| Darija speech and assistive vision | Which words still fail on unseen questions? |
| Retrieval and customer service agents | When should an agent ask someone to step in? |
| Quantum security and optimization | How exposed blockchain signatures are to quantum attacks |

## 💬 Connect With Me

<p align="center">
  <a href="https://www.linkedin.com/in/meriem-lmoubariki-591710351/">LinkedIn</a> ·
  <a href="https://www.meriemlmoubariki.pro/">Portfolio</a> ·
  <a href="mailto:m.lmoubariki@aui.ma">Email</a> ·
  <a href="https://myriamlmiii.github.io/myriamlmiii/">Interactive lab</a> ·
  <a href="./PROJECTS.md">More projects</a>
</p>
