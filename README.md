# Meriem Lmoubariki

**Applied AI Engineer and Researcher** · Morocco · Open to international relocation

I build assistive technology in Moroccan Darija and English. My work spans computer vision, speech and machine learning for energy systems. I’m looking for a full-time engineering role.

[Portfolio](https://www.meriemlmoubariki.pro/) · [Research](https://www.meriemlmoubariki.pro/#record) · [Interactive lab](https://myriamlmiii.github.io/myriamlmiii/) · [Project index](./PROJECTS.md) · [LinkedIn](https://www.linkedin.com/in/meriem-lmoubariki-591710351/) · [Email](mailto:m.lmoubariki@aui.ma)

## Open source

- **[Microsoft VS Code · pull request #355028](https://github.com/microsoft/vscode/pull/355028)**. I proposed a fix for opacity loss in the color picker. In isolated tests, **all 256 alpha values** survived a round trip through either RGB or HSL. Before the fix, 155 changed in each format. [Bug report](https://github.com/microsoft/vscode/issues/355027)
- **[NVDA screen reader · code review](https://github.com/nvaccess/nvda/pull/21359#pullrequestreview-6534689883)**. I reproduced an Arabic reading-order bug. Splitting a sentence into two OCR fragments changed the order of the words. [Run my 60-layout Python experiment](./research/ocr/README.md)
- **[Darija Open Dataset · pull request #220](https://github.com/darija-open-dataset/dataset/pull/220)**. I submitted 50 English translations of Moroccan Darija sentences and preserved both source spellings. [Translation task](https://github.com/darija-open-dataset/dataset/issues/94)

## Selected work

<p align="center">
  <a href="https://meriemlmoubariki.pro/work/sova"><img src="./assets/sova.svg" width="32%" alt="SOVA smart glasses prototype · Read the case study"></a>
  <a href="https://meriemlmoubariki.pro/work/calculus-tutor"><img src="./assets/tutor.svg" width="32%" alt="Calculus II tutor · See how it cites lecture slides"></a>
  <a href="https://github.com/myriamlmiii/connect-cih-hackathon"><img src="./assets/connect.svg" width="32%" alt="Connect · Open the courier payout prototype"></a>
</p>

**[SOVA smart glasses](https://www.meriemlmoubariki.pro/work/sova)** read text and describe scenes in Moroccan Darija and English. I cut the median time from a question to the first spoken word from **4.40 to 0.94 seconds**. Twenty people tested the glasses, including four visually impaired users. The project used over 250 GB of raw Darija speech and text. [Try the audio queue](https://myriamlmiii.github.io/myriamlmiii/#sova)

**[Calculus II tutor](https://www.meriemlmoubariki.pro/work/calculus-tutor)** serves **600 engineering students** at Al Akhawayn University. Each answer cites a lecture slide. The tutor answered **47 of 50** questions correctly on a course evaluation set. [Query sample notes](https://myriamlmiii.github.io/myriamlmiii/#tutor)

**[Connect](https://github.com/myriamlmiii/connect-cih-hackathon)** splits courier payouts using integer centimes and simulated banking APIs. [Playwright tests](https://github.com/myriamlmiii/connect-cih-hackathon/blob/story-mode/e2e/journey.spec.ts) cover the payout flow and Arabic layout. [Try a payout](https://myriamlmiii.github.io/myriamlmiii/#connect)

## Code you can run

| Engineering question | Implementation | How to check it |
| --- | --- | --- |
| Does a forecast accidentally use future observations? | [Rolling forecast comparison](https://github.com/myriamlmiii/montreal-aqi-forecasting-ml-comparative-study/tree/main/demo) | [Change a target hour and check that the prediction stays the same](https://github.com/myriamlmiii/montreal-aqi-forecasting-ml-comparative-study/blob/main/demo/compare-windows.test.cjs) |
| How much search does a better heuristic save? | [A* solver in Python](https://github.com/myriamlmiii/15-puzzle-ai-heuristics/blob/main/15puzzle/search.py) | [Check optimality on 414 boards](https://github.com/myriamlmiii/15-puzzle-ai-heuristics#a-reproducible-benchmark) |
| Do spelling variants stay close in Moroccan Darija? | [Word2Vec notebook](https://github.com/myriamlmiii/darija-word2vec-nlp/blob/main/nlp_final.ipynb) | [Compare nearest neighbors](https://myriamlmiii.github.io/myriamlmiii/#darija) |

## Research in energy systems

<a href="https://myriamlmiii.github.io/myriamlmiii/#noor"><img src="./assets/research.svg" width="100%" alt="Meriem Lmoubariki · Predictive maintenance and AI research"></a>

### [Predicting failures at the Noor Ouarzazate solar complex](https://mrforum.com/product/9781644904091-28/)

In my [ICEF 2026 study](https://doi.org/10.21741/9781644904091-28), I used spiking neural networks to flag potential failures and quantum-inspired optimization to schedule maintenance.

I analyzed **18 months** of operating logs from **7,400 heliostats**, the mirrors that track the sun. The model predicted failures **48 to 72 hours** in advance with **91.3% accuracy**.

**[Read the paper](https://doi.org/10.21741/9781644904091-28)** · **[View slides (PDF)](https://www.meriemlmoubariki.pro/images/projects/ICEF26_Technical_Professional.pptx.pdf)** · **[Run the solar experiment](https://myriamlmiii.github.io/myriamlmiii/#noor)** · [Python code](./research/noor/README.md)

<a href="https://myriamlmiii.github.io/myriamlmiii/#noor"><img src="./assets/warning-window.svg" width="100%" alt="Synthetic warning example. Alerts 60 and 72 hours before failure meet the target. A 12-hour warning arrives too late. Try the interactive experiment."></a>

## [Explore the interactive lab](https://myriamlmiii.github.io/myriamlmiii/)

Change the weather to [reroute a campus delivery](https://myriamlmiii.github.io/myriamlmiii/#dorms?v0=East&v1=Snow&v2=6), [schedule an audio cue in Darija](https://myriamlmiii.github.io/myriamlmiii/#sova) or [split a courier payout](https://myriamlmiii.github.io/myriamlmiii/#connect). Each experiment shows its inputs, method and results. You can download a run as JSON.

## More projects

<p align="center">
  <a href="https://github.com/myriamlmiii/darija-word2vec-nlp/blob/main/nlp_final.ipynb"><img width="49%" src="./assets/darija.svg" alt="Darija Word2Vec terminal showing three spelling variants of بزاف. Open the notebook."></a>
  <a href="https://the-observer.pages.dev/observe"><img width="49%" src="./assets/observer.svg" alt="Orbital illustration of The Observer’s gravity experiment. Open the interactive simulation."></a>
</p>

- **[Darija Word2Vec](https://github.com/myriamlmiii/darija-word2vec-nlp/blob/main/nlp_final.ipynb)** · I trained 100-dimensional skip-gram embeddings. The closest match to **بزاف** (“a lot”) was **بزااف**, the same word stretched for emphasis, with a cosine similarity of **0.899**.
- **[The Observer](https://github.com/myriamlmiii/the-observer)** · I track prediction error and compute Shannon entropy over particle speeds to explore when motion becomes hard to predict. [Run the simulation](https://the-observer.pages.dev/observe).

<details>
<summary><strong>Implementation notes, benchmarks and tests</strong></summary>

| System | Engineering detail | Inspect |
| --- | --- | --- |
| Darija NLP | The notebook trains on 1 million sentences with a context window of 5 and 10 negative samples. The report also covers a 3 million sentence run. | [Training report](https://github.com/myriamlmiii/darija-word2vec-nlp/blob/main/darija_word2vec_final_report.pdf) |
| Computer vision | The tuned CIFAR-10 CNN reached 72.4% validation accuracy and 67.3% test accuracy. Cats and dogs were a frequent source of errors. | [Keras notebook](https://github.com/myriamlmiii/computer-vision-cnn/blob/main/cnn_cifar10.ipynb) |
| Simulation | Each step updates particle velocities and positions. The analysis groups speeds into 24 bins to estimate entropy. | [Physics](https://github.com/myriamlmiii/the-observer/blob/master/lib/physics.js) · [Analysis](https://github.com/myriamlmiii/the-observer/blob/master/lib/analysis.js) |
| Algorithms | Our Python Fibonacci heap uses cascading cuts for decrease-key. Tests cover minimum updates, invalid key increases and deletion. | [Heap](https://github.com/myriamlmiii/fibonacci-heap-algorithm/blob/main/src/fibonacci_heap.py) · [Tests](https://github.com/myriamlmiii/fibonacci-heap-algorithm/blob/main/tests/test_decrease_delete.py) |
| Data engineering | A PySpark job filters invalid quantities and prices, calculates revenue per line item and aggregates sales by hour. | [Spark job](https://github.com/myriamlmiii/E-Commerce-Customer-Behavior-Analysis-BigData/blob/master/app.py) |

</details>

## Tools I use

<p align="center">
  <a href="https://www.python.org/"><img src="./assets/tools/python.svg" height="76" alt="Python"></a>
  <a href="https://pytorch.org/"><img src="./assets/tools/pytorch.svg" height="76" alt="PyTorch"></a>
  <a href="https://opencv.org/"><img src="./assets/tools/opencv.svg" height="76" alt="OpenCV"></a>
  <a href="https://fastapi.tiangolo.com/"><img src="./assets/tools/fastapi.svg" height="76" alt="FastAPI"></a>
  <a href="https://www.typescriptlang.org/"><img src="./assets/tools/typescript.svg" height="76" alt="TypeScript"></a>
  <a href="https://nextjs.org/"><img src="./assets/tools/nextjs.svg" height="76" alt="Next.js"></a>
  <a href="https://www.postgresql.org/docs/current/sql.html"><img src="./assets/tools/sql.svg" height="76" alt="SQL"></a>
  <a href="https://www.docker.com/"><img src="./assets/tools/docker.svg" height="76" alt="Docker"></a>
</p>

[Browse the project index](./PROJECTS.md) · [Run the experiments](https://myriamlmiii.github.io/myriamlmiii/)
