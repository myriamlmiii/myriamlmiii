const repos=[
 [
  "fibonacci-heap-algorithm",
  "main"
 ],
 [
  "computer-vision-cnn",
  "main"
 ],
 [
  "electromagnetism-motor-applied-physics",
  "main"
 ],
 [
  "clarity-bot",
  "main"
 ],
 [
  "bigonezbrand-website",
  "main"
 ],
 [
  "BigData-HealthRisk-ML",
  "main"
 ],
 [
  "E-Commerce-Customer-Behavior-Analysis-BigData",
  "master"
 ],
 [
  "AUI-Start-Link",
  "main"
 ],
 [
  "delivery2dorms",
  "main"
 ],
 [
  "iot-smart-temperature-humidity-monitor",
  "main"
 ],
 [
  "topological-sort-research",
  "main"
 ],
 [
  "spark-kafka-streaming-project",
  "main"
 ],
 [
  "kafka-log-processing-system-big-data",
  "main"
 ],
 [
  "hadoop-hive-batch-processing",
  "main"
 ],
 [
  "hadoop-hdfs-cluster-deployment",
  "main"
 ],
 [
  "spark-batch-log-analytics",
  "main"
 ],
 [
  "darija-word2vec-nlp",
  "main"
 ],
 [
  "sentiment-analysis-logistic-regression",
  "main"
 ],
 [
  "toxic-tweet-detection-deep-learning",
  "main"
 ],
 [
  "netflix-oop-java-application",
  "main"
 ],
 [
  "15-puzzle-ai-heuristics",
  "main"
 ],
 [
  "bayesian-ghost-game",
  "main"
 ],
 [
  "gradient-descent-optimization",
  "main"
 ],
 [
  "ai-planning-with-pddl",
  "main"
 ],
 [
  "jai-inspired-features",
  "main"
 ],
 [
  "montreal-aqi-forecasting-ml-comparative-study",
  "main"
 ],
 [
  "the-observer",
  "master"
 ],
 [
  "myriamlmiii",
  "main"
 ],
 [
  "connect-cih-hackathon",
  "story-mode"
 ]
];

const portfolio = 'https://www.meriemlmoubariki.pro'
const catalog = [
 [27,'noor','Noor Ouarzazate','Research','Python · Spiking neural networks · Scheduling','Synthetic events','research/noor/lead_time.py',
 'A solar mirror is about to fail. Can the crew get two to three days of notice?',
 'Each mirror has one failure. Only the first alert between 48 and 72 hours earns credit. The second alert for A follows four hours later. These example events illustrate lead time independently of the published model.',
 ['Paper','https://doi.org/10.21741/9781644904091-28'],['Slides',portfolio+'/images/projects/ICEF26_Technical_Professional.pptx.pdf']],
 [null,'sova','SOVA','Research','Python · OpenCV · YOLO · Speech','Synthetic events','',
 'Which sound should reach the listener first?',
 'This small scheduler illustrates how a high-priority warning can interrupt speech. It uses scripted events and no microphone or camera. The case study covers the glasses and bilingual interface.',
 ['Case study',portfolio+'/work/sova']],
 [8,'dorms','Delivery2Dorms','Products','Next.js · React · TypeScript','Reconstruction','README.md',
 'A student’s order is waiting at the gate. Find a route before dinner gets cold.',
 'Dijkstra’s algorithm picks the shortest open path. Snow closes the gym shortcut. This reconstruction uses a fictional map, a two-minute handoff and assumed walking speeds. No orders are sent.'],
 [28,'connect','Connect','Products','TypeScript · Next.js · FastAPI · Python','Synthetic payout','apps/courier/src/lib/engine.ts',
 'How much can a courier spend after a shift?',
 'The prototype uses centimes. Reserve 1% and 2% for two illustrative pots, then save a share of the remaining balance. This scenario omits debt and prior shifts. These are demo settings only.',
 ['Recording','docs/demo.webm']],
 [16,'darija','Darija Word2Vec','Language','Python · Jupyter · Gensim','Notebook results','nlp_final.ipynb',
 'Do stretched spellings stay close in Moroccan Darija?',
 'Choose one of five saved queries from the million-sentence experiment. Rank the top five terms by cosine similarity and change the cutoff. The model weights are outside this demo.',
 ['Report','darija_word2vec_final_report.pdf']],
 [26,'observer','The Observer','Research','JavaScript · React · Three.js','Physics engine','lib/physics.js',
 'When does a particle swarm become harder to predict?',
 'Replay deterministic initial conditions using the project’s physics step. The entropy score describes the spread of final speeds across 24 bins. It is normalized by the maximum possible bin entropy.',
 ['Full simulation','https://the-observer.pages.dev/observe']],
 [20,'puzzle','15-puzzle solver','Algorithms','Python · A*','Search','15puzzle/search.py',
 'Solve the same shuffled board with two search heuristics.',
 'A* ranks a state by moves so far plus its estimate to the goal. Swap the heuristic and compare expanded states. The blank belongs at the lower right. Every shuffle uses legal moves.',['Results','15puzzle/results.csv']],
 [10,'papers','Citation order','Algorithms','Python · NetworkX · Scala','Project graph','src/data/research_data.py',
 'Can you read all ten papers without missing a prerequisite?',
 'Kahn’s algorithm peels off papers whose prerequisites are complete. Insert one hypothetical citation from the first paper to the last and watch the cycle stop the schedule.',['Report','final_report.pdf']],
 [3,'clarity','ClarityBot','Language','Next.js · React · Node.js','Local rewrite','pages/api/simplify.js',
 'What changes when you explain a technical idea to a beginner?',
 'A local phrase dictionary replaces jargon and counts the edits. The original application routes requests through an API. This example sends nothing to an external model.',['Video','https://youtu.be/spmew1MUUtM']],
 [null,'tutor','Calculus II tutor','Language','Python · Retrieval · Course citations','Sample notes','',
 'Can you trace a calculus answer back to its source?',
 'The browser scores three short example notes by token overlap and returns the best supporting explanation. Try “integration by parts”, “geometric series” or an unrelated question. These notes are independent of the course documents.',
 ['Case study',portfolio+'/work/calculus-tutor']],
 [1,'cnn','CIFAR-10','Research','Python · TensorFlow · Keras · Jupyter','Reported results','cnn_cifar10.ipynb',
 'How far does validation accuracy carry over to the test set?',
 'Compare the baseline validation milestones and the tuned model’s two splits. The count estimate applies a rounded percentage to a hypothetical batch. No new images are classified.',['Video','https://youtu.be/wXUQDArZj-Q']],
 [18,'neural','Neural classifiers','Language','Python · GloVe · LSTM · CNN','Saved metrics','LSTM/LSTM_metrics (4).csv',
 'Does the best model change when you switch from accuracy to F1?',
 'Rank the four classifiers using the repository’s metric CSVs. The margin compares the top two across the full set. No tweet text is transferred or classified.'],
 [17,'baseline','TF-IDF baseline','Language','Python · Jupyter · scikit-learn','Sample corpus','CODE.ipynb',
 'Which words separate one short message from the rest?',
 'Fit smoothed inverse document frequency on three example messages, then L2-normalize a new vector. This isolates the feature step that precedes logistic regression. Try “the quiet campus” or “late train”.'],
 [5,'neighbors','Similarity search','Research','Python · FAISS · NumPy · pandas','Synthetic records','build_index.py',
 'How does the closest match change after standardizing the features?',
 'The original index uses standardized survey rows. Here six invented three-dimensional vectors demonstrate normalization and inner product search without personal records or a health prediction.'],
 [25,'air','Montréal air quality','Research','Gradient boosting · Time series','Synthetic series','README.md',
 'Can a rolling average anticipate a sudden evening spike?',
 'Every one-hour prediction uses past observations only. Compare mean absolute error against the last observed value. This baseline exercise uses an invented series and does not reproduce the study’s forecasts.'],
 [22,'optimizer','Gradient descent vs Adam','Algorithms','Python · NumPy · Matplotlib','Numerical solver','question5.py',
 'Can two optimizers starting together end up in different valleys?',
 'Both solvers start at (10, 8) on the radial sine surface in question 5. The plot samples their objective values at equal intervals. Adam uses bias-corrected moments.'],
 [21,'ghost','Bayesian ghost','Algorithms','JavaScript · HTML · CSS','Grid inference','gamescript.js',
 'Which cells remain possible after a noisy distance clue?',
 'Start with 104 equally likely cells. Keep cells in the selected Manhattan distance band, then normalize the remaining probability mass. The bright cross marks your probe.',['Video','https://youtu.be/nO9lVMx8nlk']],
 [0,'heap','Fibonacci heap','Algorithms','Python · pytest','Recorded execution','src/fibonacci_heap.py',
 'What happens to the tree when a child becomes the minimum?',
 'Step through three traces generated by running the Python implementation. Removing the minimum consolidates roots of equal degree. Decreasing a child below its parent cuts it back into the root list.'],
 [23,'blocks','Blocks World','Algorithms','PDDL · Java · PDDL4J','State search','blocksworld/blocksworld.pddl',
 'Can one robotic arm build the target stack?',
 'Breadth-first search explores legal pick-up, stack, unstack and put-down transitions. A single gripper can hold only one block. The two-block goal comes from pb0.'],
 [24,'debug','Tracing Python','Algorithms','Python · Profiling · Graphs','Saved benchmarks','outputs/metrics/dfs_vs_bfs.csv',
 'Which traversal used less memory at the same depth?',
 'Read the project’s saved timing and memory measurements for depth-first and breadth-first traversal. The results describe the measured setup and can vary across machines.'],
 [7,'incubator','AUI Start Link','Products','Python · Streamlit · Supabase','Sample directory','app.py',
 'Which mentor has the right experience for this founder?',
 'Rank fictional profiles by overlap with the selected needs. Matching stays local and does not contact mentors or query a campus database.'],
 [4,'shop','BigOnezBrand','Products','Next.js · React · TypeScript','Sample inventory','app/page.tsx',
 'Can this basket be fulfilled from the stock on the shelf?',
 'Pick a style and size to compare the requested quantity against invented stock. The basket only quotes the units on hand. There is no checkout or charge.'],
 [19,'plans','Streaming plans','Products','Java · OOP · Serialization','Plan model','src/NetflixApp/User/Sub/Plan.java',
 'What happens when one more screen joins the account?',
 'The plan examples in the README permit one, two or four screens. Compare simultaneous requests to capacity and find the smallest qualifying tier.'],
 [6,'retail','Retail revenue','Data systems','Python · Apache Spark · pandas','Exported sales','hourly_sales.csv',
 'When does the shop earn the most revenue?',
 'Filter the exported hourly sums by trading window. The Spark job drops nonpositive unit prices and quantities, multiplies the two and groups invoices by hour.',['PySpark job','app.py']],
 [11,'stream','Streaming offsets','Data systems','Apache Spark · Apache Kafka · Docker','Local simulation','streaming.pdf',
 'How much of the event stream is still waiting to be read?',
 'Consume a prefix of twelve sample status events. Split them into micro-batches and count each status. The next offset is the first unconsumed position.'],
 [12,'kafka','Kafka consumer groups','Data systems','Apache Kafka · Docker','Local simulation','kafa-bigdata.pdf',
 'When does adding a consumer stop helping?',
 'This round-robin assignment gives each partition to one member per group. Independent groups replay the stream. Each partition contains one example message.'],
 [15,'logs','Batch log analysis','Data systems','Apache Spark · Python · Scala','Local simulation','README.md',
 'Which endpoint accounts for slow requests?',
 'Parse a short fixture of HTTP requests. Discard malformed records, filter by status and group latency by path. Download the run to inspect counts and means.'],
 [13,'hive','MapReduce word count','Data systems','Apache Hadoop · Apache Hive','Local simulation','mapreduce.pdf',
 'Do more workers change the final word count?',
 'Type a short passage. Each mapper builds a local count, then a reducer sums partial counts by token. Inspect the intermediate maps in the run data.'],
 [14,'hdfs','HDFS replication','Data systems','Apache Hadoop · Docker','Local simulation','hdfs-cluster-deployment.pdf',
 'Can the file survive the loss of a storage node?',
 'Split a file into 128 MB blocks and place replicas on four simulated nodes in rotation. Each block needs a surviving copy to remain readable. Rack placement and repair are outside this simulation.'],
 [9,'climate','Room monitor','Hardware','Python · Flask · Raspberry Pi · DHT11','Sensor replay','Report.docx',
 'What should the display do when a sensor misses a reading?',
 'Replay twelve simulated samples. The sixth lacks a temperature. The dashboard keeps the last valid reading, counts rejected rows and converts temperature on request.',['Video','https://youtube.com/shorts/CnK53f1SOVg']],
 [2,'motor','DC motor','Hardware','Electromagnetism · Coil · Magnet','Idealized physics','README.md',
 'How does coil orientation change the turning force?',
 'The coil torque is N × I × A × B × sin θ. Here A is 0.0025 m² and B is 0.08 T. The angle runs from the coil normal to the field. This idealized curve omits friction and commutation.',['Video','https://youtu.be/FNwg7f-XE30']]
]
