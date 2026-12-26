<a href="https://myriamlmiii.github.io/myriamlmiii/#noor"><img src="./assets/research.svg" width="100%" alt="Meriem Lmoubariki · Predictive maintenance and AI research"></a>

<p align="center">
  <a href="https://myriamlmiii.github.io/myriamlmiii/"><strong>Run 31 experiments ↗</strong></a> &nbsp; · &nbsp;
  <a href="https://www.meriemlmoubariki.pro/#record"><strong>Research</strong></a> &nbsp; · &nbsp;
  <a href="https://meriemlmoubariki.pro"><strong>Portfolio</strong></a> &nbsp; · &nbsp;
  <a href="./PROJECTS.md"><strong>Project index</strong></a> &nbsp; · &nbsp;
  <a href="https://linkedin.com/in/meriem-lmoubariki-591710351">LinkedIn</a> &nbsp; · &nbsp;
  <a href="mailto:m.lmoubariki@aui.ma">Email</a>
</p>

I’m Meriem, a **predictive maintenance researcher** and applied AI engineer based in Morocco. I study how early we can detect equipment failures and how maintenance teams can use that time to plan repairs.

### [Predicting failures at the Noor Ouarzazate solar complex](https://mrforum.com/product/9781644904091-28/)

In my [ICEF 2026 study](https://doi.org/10.21741/9781644904091-28), I used spiking neural networks to flag potential failures and quantum-inspired optimization to schedule maintenance.

I analyzed **18 months** of operating logs from **7,400 heliostats**, the mirrors that track the sun. The model predicted failures **48 to 72 hours** in advance with **91.3% accuracy**.

**[Read the paper](https://doi.org/10.21741/9781644904091-28)** · **[View slides (PDF)](https://www.meriemlmoubariki.pro/images/projects/ICEF26_Technical_Professional.pptx.pdf)** · **[Run the solar experiment](https://myriamlmiii.github.io/myriamlmiii/#noor)** · [Python code](./research/noor/README.md)

<a href="https://myriamlmiii.github.io/myriamlmiii/#noor"><img src="./assets/warning-window.svg" width="100%" alt="Synthetic warning example. Alerts 60 and 72 hours before failure meet the target. A 12-hour warning arrives too late. Try the interactive experiment."></a>

### [Explore the interactive lab](https://myriamlmiii.github.io/myriamlmiii/)

Change the weather to [reroute a campus delivery](https://myriamlmiii.github.io/myriamlmiii/#dorms?v0=East&v1=Snow&v2=6), [schedule an audio cue in Darija](https://myriamlmiii.github.io/myriamlmiii/#sova) or [split a courier payout](https://myriamlmiii.github.io/myriamlmiii/#connect). Each experiment shows its inputs, method and results. You can download a run as JSON.

### Selected engineering projects

<p align="center">
  <a href="https://meriemlmoubariki.pro/work/sova"><img src="./assets/sova.svg" width="32%" alt="SOVA smart glasses prototype · Read the case study"></a>
  <a href="https://meriemlmoubariki.pro/work/calculus-tutor"><img src="./assets/tutor.svg" width="32%" alt="Calculus II tutor · See how it cites lecture slides"></a>
  <a href="https://github.com/myriamlmiii/connect-cih-hackathon"><img src="./assets/connect.svg" width="32%" alt="Connect · Open the courier payout prototype"></a>
</p>

**[SOVA](https://meriemlmoubariki.pro/work/sova) · Computer vision and speech**  
I built smart glasses that read text and describe scenes in Darija and English for blind and low-vision people. I measured the delay from a question to the first spoken word and cut the median from **4.40 s to 0.94 s**.

**[Calculus II assistant](https://meriemlmoubariki.pro/work/calculus-tutor) · Retrieval-augmented generation**  
I deployed a tutor for **600 engineering students** at Al Akhawayn University. It retrieves course material before generating an answer and links to the supporting lecture slide so students can check the result.

[Try SOVA’s audio queue](https://myriamlmiii.github.io/myriamlmiii/#sova) · [Query the tutor’s sample notes](https://myriamlmiii.github.io/myriamlmiii/#tutor) · [Inspect Connect’s payout model](https://myriamlmiii.github.io/myriamlmiii/#connect)

### Explore the code

<p align="center">
  <a href="https://github.com/myriamlmiii/darija-word2vec-nlp/blob/main/nlp_final.ipynb"><img width="49%" src="./assets/darija.svg" alt="Darija Word2Vec terminal showing three spelling variants of بزاف. Open the notebook."></a>
  <a href="https://the-observer.pages.dev/observe"><img width="49%" src="./assets/observer.svg" alt="Orbital illustration of The Observer’s gravity experiment. Open the interactive simulation."></a>
</p>

- **[Darija Word2Vec](https://github.com/myriamlmiii/darija-word2vec-nlp/blob/main/nlp_final.ipynb)** · I trained 100-dimensional skip-gram embeddings. The closest match to **بزاف** (“a lot”) was **بزااف**, the same word stretched for emphasis, with a cosine similarity of **0.899**.
- **[The Observer](https://github.com/myriamlmiii/the-observer)** · I track prediction error and compute Shannon entropy over particle speeds to explore when motion becomes hard to predict. [Run the simulation](https://the-observer.pages.dev/observe).
- **[Connect](https://github.com/myriamlmiii/connect-cih-hackathon)** · This hackathon prototype splits courier payouts using integer centimes and simulated banking APIs. [Playwright tests](https://github.com/myriamlmiii/connect-cih-hackathon/blob/story-mode/e2e/journey.spec.ts) cover the payout flow and Arabic layout.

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

### Tools I use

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

### GitHub activity

<p align="center">
  <a href="./PROJECTS.md"><img width="49%" src="./assets/project-map.svg" alt="28 public projects in six categories · Browse the project index"></a>
  <a href="https://github.com/myriamlmiii?tab=overview"><img width="49%" src="https://github-readme-streak-stats.herokuapp.com/?user=myriamlmiii&hide_border=true&background=073B39&stroke=28615D&ring=FFB76B&fire=FFB76B&currStreakLabel=A7E1D1&currStreakNum=FFF5DF&sideNums=FFF5DF&sideLabels=A7E1D1&dates=B2D1C8&border_radius=14" alt="Public contributions and streaks · See my GitHub activity"></a>
</p>

<p align="center">
  <a href="./PROJECTS.md">Browse all 28 projects →</a> &nbsp; &nbsp; <img align="center" alt="Profile views" src="https://komarev.com/ghpvc/?username=myriamlmiii&color=11695e&style=flat-square&label=PROFILE+VIEWS">
</p>
