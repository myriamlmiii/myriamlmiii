# Public projects

[Open the interactive lab](https://myriamlmiii.github.io/myriamlmiii/) · [Solar warning experiment](https://myriamlmiii.github.io/myriamlmiii/#noor) · [SOVA voice queue](https://myriamlmiii.github.io/myriamlmiii/#sova) · [Calculus tutor](https://myriamlmiii.github.io/myriamlmiii/#tutor)

Each demo identifies the data it uses. Some run an algorithm, some replay saved results and others simulate a project with sample data. The repository links lead to the original project material.

[Profile](https://github.com/myriamlmiii) · [Predictive maintenance paper](https://doi.org/10.21741/9781644904091-28) · [Warning evaluation in Python](./research/noor/README.md) · [Portfolio](https://meriemlmoubariki.pro)

[Language and vision](#language-and-vision) · [Models and simulations](#models-and-simulations) · [Products and prototypes](#products-and-prototypes) · [Data engineering](#data-engineering) · [Algorithms and developer tools](#algorithms-and-developer-tools) · [Hardware](#hardware)

## Featured engineering projects

[Browse the workflow diagrams](./WORKFLOWS.md) · [Meeting Intelligence](https://myriamlmiii.github.io/myriamlmiii/meetings/) · [Differential-drive simulator](https://myriamlmiii.github.io/myriamlmiii/robotics/)

- **[SOVA smart glasses](https://github.com/myriamlmiii/sova-smart-glasses)** · [Workflow](./docs/workflows/sova.svg)  
  Vision rules bypass the language model for warnings. The queue can interrupt a long description.
- **[Calculus II · Retrieval with citations](https://github.com/myriamlmiii/aui-calculus-rag-assistant)** · [Workflow](./docs/workflows/calculus.svg)  
  The retrieval layer fuses keyword and vector results. The assistant should decline a question it cannot support with course material.
- **[Customer center agents](https://github.com/myriamlmiii/aui-customer-center-agents)** · [Workflow](./docs/workflows/center.svg)  
  Sensitive requests go directly to staff. The public examples use synthetic messages and stop at draft review.
- **[KMUTT · Research reporting](https://github.com/myriamlmiii/kmutt-aromatase-virtual-screening)** · [Workflow](./docs/workflows/kmutt.svg)  
  The public view uses three aggregate values. The separate synthetic validation example does not reconstruct the study.
- **[UFV · Crop vision evaluation](https://github.com/myriamlmiii/ufv-crop-disease-vision)** · [Workflow](./docs/workflows/crop.svg)  
  The public evaluator generates a confusion matrix from test rows only. It includes an illustrative dataset.
- **[Freelance automation](https://github.com/myriamlmiii/ai-automation-portfolio)** · [Workflow](./docs/workflows/automation.svg)  
  The standalone adapter retries transient failures twice. It never automatically emails the resulting draft.
- **[U-Investors · Deal review](https://github.com/myriamlmiii/u-investors-deal-flow-architecture)** · [Workflow](./docs/workflows/investors.svg)  
  Review time fell from 30 to 5 minutes per file. The architecture is public, while the examples use fictional deal details.
- **[LLM and RAG evaluation](https://github.com/myriamlmiii/llm-and-rag-evaluation-toolkit)** · [Workflow](./docs/workflows/evaluation.svg)  
  A duplicate document takes a slot but earns credit once. Cases with no relevant documents are scored separately.

## Language and vision

- **[Darija Open Dataset · contribution fork](https://github.com/myriamlmiii/dataset)** · [Translation log](./DODA.md)  
  Review my English translations alongside the original Latin and Arabic spellings.

- **[Moroccan Darija embeddings](https://github.com/myriamlmiii/darija-word2vec-nlp)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#darija) · [Notebook](https://github.com/myriamlmiii/darija-word2vec-nlp/blob/main/nlp_final.ipynb)  
  See which spellings of **بزاف** cluster together in Word2Vec.
- **[CIFAR-10 image classification](https://github.com/myriamlmiii/computer-vision-cnn)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#cnn) · [Notebook](https://github.com/myriamlmiii/computer-vision-cnn/blob/main/cnn_cifar10.ipynb)  
  Compare the baseline and tuned networks. Inspect where the classifier confuses cats and dogs.
- **[ClarityBot](https://github.com/myriamlmiii/clarity-bot)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#clarity) · [API route](https://github.com/myriamlmiii/clarity-bot/blob/main/pages/api/simplify.js)  
  Choose a reading level and turn technical prose into a simpler explanation.
- **[Tweet classification baseline](https://github.com/myriamlmiii/sentiment-analysis-logistic-regression)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#baseline) · [Notebook](https://github.com/myriamlmiii/sentiment-analysis-logistic-regression/blob/main/CODE.ipynb)  
  Use TF-IDF and logistic regression to classify tweets.
- **[Neural tweet classifiers](https://github.com/myriamlmiii/toxic-tweet-detection-deep-learning)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#neural) · *Results*  
  Compare saved results from recurrent networks and a 1D convolutional model.

## Models and simulations

- **[The Observer](https://github.com/myriamlmiii/the-observer)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#observer) · [Analysis](https://github.com/myriamlmiii/the-observer/blob/master/lib/analysis.js)  
  Watch how predictability changes as particles interact in simulated worlds.
- **[Bayesian Ghost Game](https://github.com/myriamlmiii/bayesian-ghost-game)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#ghost) · [Game logic](https://github.com/myriamlmiii/bayesian-ghost-game/blob/main/gamescript.js)  
  Use noisy clues about distance and direction to locate a hidden ghost.
- **[Gradient descent and Adam](https://github.com/myriamlmiii/gradient-descent-optimization)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#optimizer) · [Report](https://github.com/myriamlmiii/gradient-descent-optimization/blob/main/Project%202%20gradient.pdf)  
  Compare how two optimizers move across a loss surface.
- **[Survey data and similarity search](https://github.com/myriamlmiii/BigData-HealthRisk-ML)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#neighbors) · [Index builder](https://github.com/myriamlmiii/BigData-HealthRisk-ML/blob/main/build_index.py)  
  Explore how a FAISS index finds similar records in a diabetes survey dataset.
- **[Montréal air quality](https://github.com/myriamlmiii/montreal-aqi-forecasting-ml-comparative-study)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#air) · *Summary*  
  Study summary comparing boosting and deep learning for air quality forecasting.

## Products and prototypes

- **[Connect](https://github.com/myriamlmiii/connect-cih-hackathon)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#connect) · [Screens](https://github.com/myriamlmiii/connect-cih-hackathon/tree/story-mode/docs/story-shots)  
  Follow a courier’s earnings from an end-of-shift payout to savings and tax allocations. The banking APIs are simulated.
- **[AUI Start Link](https://github.com/myriamlmiii/AUI-Start-Link)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#incubator) · [App](https://github.com/myriamlmiii/AUI-Start-Link/blob/main/app.py)  
  Connect student founders, investors and mentors through a campus incubator prototype.
- **[Delivery2Dorms](https://github.com/myriamlmiii/delivery2dorms)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#dorms) · *Case study*  
  Read the story behind a student delivery service and its front-end design.
- **[BigOnezBrand](https://github.com/myriamlmiii/bigonezbrand-website)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#shop) · [Source](https://github.com/myriamlmiii/bigonezbrand-website/tree/main/app)  
  Browse a Next.js storefront for a Moroccan clothing brand.
- **[Streaming service in Java](https://github.com/myriamlmiii/netflix-oop-java-application)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#plans) · [Source](https://github.com/myriamlmiii/netflix-oop-java-application/tree/main/src)  
  Model account types, subscriptions and saved state with Java objects.

## Data engineering

- **[Retail transactions](https://github.com/myriamlmiii/E-Commerce-Customer-Behavior-Analysis-BigData)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#retail) · [Analysis](https://github.com/myriamlmiii/E-Commerce-Customer-Behavior-Analysis-BigData/blob/master/app.py)  
  Clean transaction data in PySpark and chart revenue by product, time and country.
- **[Spark and Kafka streaming](https://github.com/myriamlmiii/spark-kafka-streaming-project)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#stream) · [Report](https://github.com/myriamlmiii/spark-kafka-streaming-project/blob/main/streaming.pdf)  
  Trace messages from a Kafka producer into a Spark streaming job.
- **[Kafka log processing](https://github.com/myriamlmiii/kafka-log-processing-system-big-data)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#kafka) · [Report](https://github.com/myriamlmiii/kafka-log-processing-system-big-data/blob/main/kafa-bigdata.pdf)  
  Compare how consumer groups divide and distribute log events.
- **[Spark log analysis](https://github.com/myriamlmiii/spark-batch-log-analytics)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#logs) · *Walkthrough*  
  Work through batch log queries with PySpark and Scala.
- **[MapReduce and Hive](https://github.com/myriamlmiii/hadoop-hive-batch-processing)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#hive) · [Report](https://github.com/myriamlmiii/hadoop-hive-batch-processing/blob/main/mapreduce.pdf)  
  Compare batch processing with warehouse queries on HDFS.
- **[HDFS cluster setup](https://github.com/myriamlmiii/hadoop-hdfs-cluster-deployment)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#hdfs) · [Report](https://github.com/myriamlmiii/hadoop-hdfs-cluster-deployment/blob/main/hdfs-cluster-deployment.pdf)  
  Follow a Docker deployment from the NameNode to the DataNodes.

## Algorithms and developer tools

- **[Fibonacci heap](https://github.com/myriamlmiii/fibonacci-heap-algorithm)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#heap) · [Tests](https://github.com/myriamlmiii/fibonacci-heap-algorithm/tree/main/tests)  
  Follow insertions, cuts and merges in a Python priority queue with a visual demo.
- **[15-puzzle search](https://github.com/myriamlmiii/15-puzzle-ai-heuristics)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#puzzle) · [Results](https://github.com/myriamlmiii/15-puzzle-ai-heuristics/blob/main/15puzzle/results.csv)  
  Compare search strategies and heuristics on the same sliding puzzle.
- **[Citation graphs](https://github.com/myriamlmiii/topological-sort-research)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#papers) · [Graph](https://github.com/myriamlmiii/topological-sort-research/blob/main/results/citation_graph.png)  
  Order research papers by their dependencies using topological sorting.
- **[Automated planning](https://github.com/myriamlmiii/ai-planning-with-pddl)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#blocks) · [Example](https://github.com/myriamlmiii/ai-planning-with-pddl/tree/main/blocksworld)  
  Describe actions and goals for Blocks World, a sliding puzzle and two other domains.
- **[Python debugging tools](https://github.com/myriamlmiii/jai-inspired-features)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#debug) · [Source](https://github.com/myriamlmiii/jai-inspired-features/tree/main/src)  
  Trace memory use and build function call graphs with a set of Jai-inspired tools.

## Hardware

- **[Room climate monitor](https://github.com/myriamlmiii/iot-smart-temperature-humidity-monitor)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#climate) · [Report](https://github.com/myriamlmiii/iot-smart-temperature-humidity-monitor/blob/main/Report.docx)  
  Send DHT11 temperature and humidity readings from a Raspberry Pi to a Flask dashboard.
- **[DC motor](https://github.com/myriamlmiii/electromagnetism-motor-applied-physics)** · [Run demo](https://myriamlmiii.github.io/myriamlmiii/#motor) · *Demo notes*  
  See how a small motor built from everyday materials demonstrates electromagnetism.
