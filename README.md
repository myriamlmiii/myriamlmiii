<a href="https://www.meriemlmoubariki.pro/"><img src="./assets/profile.svg" width="100%" alt="Meriem Lmoubariki · Applied AI and research · Morocco"></a>

<p align="center">
  <a href="https://www.meriemlmoubariki.pro/"><img src="./assets/links/portfolio.svg" width="132" alt="Portfolio"></a>
  <a href="https://myriamlmiii.github.io/myriamlmiii/"><img src="./assets/links/lab.svg" width="132" alt="Try the interactive lab"></a>
  <a href="https://www.linkedin.com/in/meriem-lmoubariki-591710351/"><img src="./assets/links/linkedin.svg" width="132" alt="LinkedIn"></a>
  <a href="mailto:m.lmoubariki@aui.ma"><img src="./assets/links/email.svg" width="132" alt="Email me at m.lmoubariki@aui.ma"></a>
</p>

<h2 align="center">Applied AI Engineer &amp; Researcher</h2>

I’m Meriem. I build software that reads signs aloud in Moroccan Darija, helps students check an answer against their lecture slides and predicts when solar equipment might fail.

**Based in Morocco** · Open to full-time engineering roles and international relocation

## Featured work

<p align="center">
  <a href="https://www.meriemlmoubariki.pro/work/sova"><img src="./assets/sova.svg" width="238" alt="SOVA smart glasses case study"></a>
  <a href="https://www.meriemlmoubariki.pro/work/calculus-tutor"><img src="./assets/tutor.svg" width="238" alt="Calculus II tutor case study"></a>
  <a href="https://doi.org/10.21741/9781644904091-28"><img src="./assets/noor.svg" width="238" alt="Noor Ouarzazate solar maintenance paper"></a>
</p>

### [SOVA](https://www.meriemlmoubariki.pro/work/sova) · Smart glasses for blind and low-vision users

SOVA reads text and describes scenes in Moroccan Darija and English. I cut the median time from a question to the first spoken word from **4.40 to 0.94 seconds**. Twenty people tested the glasses, including four with visual impairments.

**Best Capstone Project Innovation** · Al Akhawayn University · 1st among 99 projects

[Try interrupting speech with a warning](https://myriamlmiii.github.io/myriamlmiii/#sova) · [Read the case study](https://www.meriemlmoubariki.pro/work/sova)

### [Calculus II tutor](https://www.meriemlmoubariki.pro/work/calculus-tutor) · Retrieval with slide citations

I built a tutor for **600 engineering students** at Al Akhawayn University. Each answer points to the lecture slide that supports it. The tutor answered **47 of 50 questions** correctly on the course evaluation set.

[Ask a question about sample notes](https://myriamlmiii.github.io/myriamlmiii/#tutor) · [See how retrieval works](https://www.meriemlmoubariki.pro/work/calculus-tutor)

### [Noor Ouarzazate](https://doi.org/10.21741/9781644904091-28) · Predictive maintenance

How early can a solar plant spot a failing mirror? I studied **18 months of operating logs from 7,400 sun-tracking mirrors**. In the study, a spiking neural network predicted failures **48 to 72 hours** ahead with **91.3% accuracy**.

<a href="https://myriamlmiii.github.io/myriamlmiii/#noor"><img src="./assets/warning-window.svg" width="100%" alt="Synthetic example. Warnings 60 and 72 hours before failure meet the target. A 12-hour warning comes too late."></a>

[Read my ICEF 2026 paper](https://doi.org/10.21741/9781644904091-28) · [Slides (PDF)](https://www.meriemlmoubariki.pro/images/projects/ICEF26_Technical_Professional.pptx.pdf) · [Test the warning window](https://myriamlmiii.github.io/myriamlmiii/#noor) · [Python code](./research/noor/README.md)

## Open source contributions

**[NVDA screen reader](https://github.com/nvaccess/nvda/pull/21359#pullrequestreview-6534689883)** · In a code review, I showed how splitting an Arabic phrase across two OCR fragments could reverse the spoken words. [Reproduce the issue across 60 layouts](./research/ocr/README.md).

**[Microsoft VS Code](https://github.com/microsoft/vscode/pull/355028)** · I [reported a color picker bug](https://github.com/microsoft/vscode/issues/355027) and proposed a fix. In isolated tests, converting colors to RGB or HSL and back changed 155 of 256 opacity values. My patch preserved all 256 in both formats.

**[Darija Open Dataset](https://github.com/darija-open-dataset/dataset/pull/220)** · I submitted English translations for **50 Moroccan Darija sentences**, keeping both original spellings for each one.

## Tech stack

<p align="center">
  <a href="https://www.python.org/"><img src="./assets/tools/python.svg" width="76" alt="Python"></a>
  <a href="https://pytorch.org/"><img src="./assets/tools/pytorch.svg" width="76" alt="PyTorch"></a>
  <a href="https://opencv.org/"><img src="./assets/tools/opencv.svg" width="76" alt="OpenCV"></a>
  <a href="https://fastapi.tiangolo.com/"><img src="./assets/tools/fastapi.svg" width="76" alt="FastAPI"></a>
  <a href="https://www.typescriptlang.org/"><img src="./assets/tools/typescript.svg" width="76" alt="TypeScript"></a>
  <a href="https://nextjs.org/"><img src="./assets/tools/nextjs.svg" width="76" alt="Next.js"></a>
  <a href="https://www.postgresql.org/docs/current/sql.html"><img src="./assets/tools/sql.svg" width="76" alt="SQL"></a>
  <a href="https://www.docker.com/"><img src="./assets/tools/docker.svg" width="76" alt="Docker"></a>
</p>

| Area | Tools I use |
| --- | --- |
| Vision and speech | Python, PyTorch, OpenCV, YOLO, Vosk |
| Language and retrieval | Gensim, Hugging Face, FAISS, LangChain |
| Data and modeling | SQL, pandas, scikit-learn, TensorFlow, Spark, Kafka |
| Applications and deployment | TypeScript, React, Next.js, FastAPI, PostgreSQL, Docker |

## Interactive lab

<p align="center">
  <a href="https://myriamlmiii.github.io/myriamlmiii/#darija"><img width="360" src="./assets/darija.svg" alt="Compare spelling variants of بزاف in Darija Word2Vec"></a>
  <a href="https://myriamlmiii.github.io/myriamlmiii/#observer"><img width="360" src="./assets/observer.svg" alt="Explore the motion of particles in The Observer"></a>
</p>

**[Darija Word2Vec](https://github.com/myriamlmiii/darija-word2vec-nlp/blob/main/nlp_final.ipynb)** · Can a model recognize an elongated spelling? The nearest neighbor to **بزاف** (“a lot”) was **بزااف**, the same word with an extra vowel. [Compare the spellings](https://myriamlmiii.github.io/myriamlmiii/#darija).

**[The Observer](https://github.com/myriamlmiii/the-observer)** · I measure prediction error and the spread of particle speeds to explore when motion becomes hard to predict. [Run the simulation](https://the-observer.pages.dev/observe).

**[Connect](https://github.com/myriamlmiii/connect-cih-hackathon)** · Split a courier’s earnings into spending and savings using integer centimes and simulated banking APIs. [Try a payout](https://myriamlmiii.github.io/myriamlmiii/#connect) · [See the tests](https://github.com/myriamlmiii/connect-cih-hackathon/blob/story-mode/e2e/journey.spec.ts).

<details>
<summary><strong>More code, benchmarks and reproducible tests</strong></summary>

| Engineering question | Implementation | How to check it |
| --- | --- | --- |
| Does a forecast accidentally use future observations? | [Rolling forecast comparison](https://github.com/myriamlmiii/montreal-aqi-forecasting-ml-comparative-study/tree/main/demo) | [Change a target hour and check that the prediction stays the same](https://github.com/myriamlmiii/montreal-aqi-forecasting-ml-comparative-study/blob/main/demo/compare-windows.test.cjs) |
| How much search does a better heuristic save? | [A* solver in Python](https://github.com/myriamlmiii/15-puzzle-ai-heuristics/blob/main/15puzzle/search.py) | [Check optimality on 414 boards](https://github.com/myriamlmiii/15-puzzle-ai-heuristics#a-reproducible-benchmark) |
| Do spelling variants stay close in Moroccan Darija? | [Word2Vec notebook](https://github.com/myriamlmiii/darija-word2vec-nlp/blob/main/nlp_final.ipynb) | [Compare nearest neighbors](https://myriamlmiii.github.io/myriamlmiii/#darija) |

| System | Engineering detail | Inspect |
| --- | --- | --- |
| Darija NLP | The notebook trains on 1 million sentences with a context window of 5 and 10 negative samples. The report also covers a 3 million sentence run. | [Training report](https://github.com/myriamlmiii/darija-word2vec-nlp/blob/main/darija_word2vec_final_report.pdf) |
| Computer vision | The tuned CIFAR-10 CNN reached 72.4% validation accuracy and 67.3% test accuracy. Cats and dogs were a frequent source of errors. | [Keras notebook](https://github.com/myriamlmiii/computer-vision-cnn/blob/main/cnn_cifar10.ipynb) |
| Simulation | Each step updates particle velocities and positions. The analysis groups speeds into 24 bins to estimate entropy. | [Physics](https://github.com/myriamlmiii/the-observer/blob/master/lib/physics.js) · [Analysis](https://github.com/myriamlmiii/the-observer/blob/master/lib/analysis.js) |
| Algorithms | Our Python Fibonacci heap uses cascading cuts for decrease-key. Tests cover minimum updates, invalid key increases and deletion. | [Heap](https://github.com/myriamlmiii/fibonacci-heap-algorithm/blob/main/src/fibonacci_heap.py) · [Tests](https://github.com/myriamlmiii/fibonacci-heap-algorithm/blob/main/tests/test_decrease_delete.py) |
| Data engineering | A PySpark job filters invalid quantities and prices, calculates revenue per line item and aggregates sales by hour. | [Spark job](https://github.com/myriamlmiii/E-Commerce-Customer-Behavior-Analysis-BigData/blob/master/app.py) |

</details>

<a href="./PROJECTS.md"><img src="./assets/index.svg" width="100%" alt="Explore the index of 28 public projects across six areas"></a>

<p align="center">
  <a href="./PROJECTS.md"><strong>Project index</strong></a> ·
  <a href="https://myriamlmiii.github.io/myriamlmiii/">Interactive lab</a> ·
  <a href="https://www.meriemlmoubariki.pro/#record">Research</a> ·
  <a href="mailto:m.lmoubariki@aui.ma">m.lmoubariki@aui.ma</a>
</p>
