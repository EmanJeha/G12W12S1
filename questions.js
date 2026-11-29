/* Questions for both games. Edit text here; keep the structure. */
window.SITE_INFO = {
 "badge": "Grade 12 · Unit 5 · Week 12 · Session 1",
 "titleText": "Graphs Games",
 "warmup": {
  "label": "Warm-up",
  "sub": "Guess today’s topic"
 },
 "wrapup": {
  "label": "Wrap-up",
  "sub": "Prove you got it"
 },
 "titleHTML": "<span class=\"c1\">G</span><span class=\"c2\">r</span><span class=\"c3\">a</span><span class=\"c4\">p</span><span class=\"c5\">h</span><span class=\"c1\">s</span> <span class=\"c2\">G</span><span class=\"c3\">a</span><span class=\"c4\">m</span><span class=\"c5\">e</span><span class=\"c1\">s</span>"
};
window.GAMES = {
 "warmup": {
  "badge": "Grade 12 · Unit 5 · Session 1 · Warm-up",
  "name": "Connect the Dots!",
  "titleHTML": "<span class=\"c1\">C</span><span class=\"c2\">o</span><span class=\"c3\">n</span><span class=\"c4\">n</span><span class=\"c5\">e</span><span class=\"c1\">c</span><span class=\"c2\">t</span> <span class=\"c3\">t</span><span class=\"c4\">h</span><span class=\"c5\">e</span><br><span class=\"c1\">D</span><span class=\"c2\">o</span><span class=\"c3\">t</span><span class=\"c4\">s</span><span class=\"c5\">!</span>",
  "intro": "Real-life networks hide today’s mystery topic. Every correct answer flips a letter. Crack the topic early for +200!",
  "rules": [
   "Play with your partner on one device",
   "Faster correct answers earn bonus points",
   "Each correct answer flips 1 letter",
   "Guess the topic early: +200",
   "Your score appears live on the smart board"
  ],
  "seconds": 40,
  "points": 100,
  "floaters": [
   "A — B",
   "→",
   "node",
   "edge",
   "👥",
   "🗺️",
   "🌐",
   "path"
  ],
  "mystery": {
   "label": "Today’s mystery topic",
   "phrase": "GRAPHS",
   "order": [
    2,
    5,
    0,
    3,
    1,
    4
   ],
   "perCorrect": 1,
   "bonus": 200,
   "accept": [
    "graphs",
    "graph",
    "graph theory"
   ],
   "finalQ": "Put all the clues together. What is today’s topic?",
   "finalOptions": [
    "Trees",
    "Graphs",
    "Queues",
    "Stacks"
   ],
   "finalAnswer": 1,
   "finalWhy": "Graphs: nodes connected by edges that represent relationships or paths."
  },
  "questions": [
   {
    "type": "mc",
    "ctx": "Friend suggestions",
    "skill": "Analyze",
    "q": "An app suggests Sara as a friend because you and Sara have 5 friends in common. What is the app looking at?",
    "options": [
     "Your photos",
     "The connections between people",
     "The time of day",
     "Your password"
    ],
    "answer": 1,
    "why": "Suggestions come from the network of connections: who is linked to whom."
   },
   {
    "type": "mc",
    "ctx": "Metro map",
    "skill": "Understand",
    "q": "On a metro map, the stations are dots. What are the lines between them?",
    "scene": "<span class=\"chip\" style=\"background:#e8337c\">🚉 station</span><span class=\"arrow\">—</span><span class=\"chip\" style=\"background:#2563eb\">🚉 station</span>",
    "options": [
     "Decorations",
     "Connections (routes) between stations",
     "Station names",
     "Ticket prices"
    ],
    "answer": 1,
    "why": "Dots = places, lines = connections. That is exactly how today’s structure works."
   },
   {
    "type": "mc",
    "ctx": "Follow",
    "skill": "Apply",
    "q": "You follow a famous athlete, but the athlete does not follow you back. The connection goes…",
    "options": [
     "both ways",
     "one way only",
     "nowhere",
     "in a circle"
    ],
    "answer": 1,
    "why": "A one-way relationship: from you to the athlete only."
   },
   {
    "type": "mc",
    "ctx": "Trees",
    "skill": "Remember",
    "q": "Last lesson: a tree starts with a special top node called the…",
    "options": [
     "leaf",
     "root",
     "edge",
     "branch"
    ],
    "answer": 1,
    "why": "A tree starts with a root node connected to the other nodes."
   },
   {
    "type": "mc",
    "ctx": "Maps",
    "skill": "Apply",
    "q": "A navigation app finds the shortest route between two cities. Each road has a distance. What does the app work with?",
    "options": [
     "Places joined by roads with distances",
     "A list of names only",
     "A single number",
     "Photos of roads"
    ],
    "answer": 0,
    "why": "Places + roads + distances: a network the app can search."
   },
   {
    "type": "mc",
    "ctx": "The big idea",
    "skill": "Synthesize",
    "q": "People + friendships, stations + routes, cities + roads. All of these are…",
    "options": [
     "Lists",
     "Nodes connected by edges",
     "Strings",
     "Loops"
    ],
    "answer": 1,
    "why": "Nodes connected by edges: a graph!"
   }
  ],
  "endHTML": "<div class=\"reveal\"><span class=\"pill\">Today’s topic</span><div class=\"big\" style=\"font:800 100px/1 'Baloo 2';margin:16px 0\">Graphs</div><p class=\"lede\">A set of nodes and a set of edges that connect them, representing relationships or paths.</p></div>",
  "topic": "Graphs"
 },
 "wrapup": {
  "badge": "Grade 12 · Unit 5 · Session 1 · Wrap-up",
  "name": "Graph Showdown",
  "titleHTML": "<span class=\"c1\">G</span><span class=\"c2\">r</span><span class=\"c3\">a</span><span class=\"c4\">p</span><span class=\"c5\">h</span><br><span class=\"c1\">S</span><span class=\"c2\">h</span><span class=\"c3\">o</span><span class=\"c4\">w</span><span class=\"c5\">d</span><span class=\"c1\">o</span><span class=\"c2\">w</span><span class=\"c3\">n</span>",
  "intro": "Eight challenges on today’s lesson: nodes and edges, directed vs undirected, graph types, and trees vs graphs.",
  "rules": [
   "Play with your partner on one device",
   "Faster correct answers earn bonus points",
   "Tap tiles to build code",
   "Tap a code line to answer",
   "Your score appears live on the smart board"
  ],
  "seconds": 45,
  "points": 100,
  "floaters": [
   "node",
   "edge",
   "→",
   "—",
   "cycle",
   "weight",
   "root?",
   "K₄"
  ],
  "questions": [
   {
    "type": "mc",
    "ctx": "Components",
    "skill": "Remember",
    "q": "What are the two main components of a graph?",
    "options": [
     "Root and leaves",
     "Nodes and edges",
     "Keys and values",
     "Rows and columns"
    ],
    "answer": 1,
    "why": "A graph is a set of nodes and a set of edges connecting them."
   },
   {
    "type": "mc",
    "ctx": "Directed",
    "skill": "Understand",
    "q": "In a directed graph, an edge can be traversed…",
    "options": [
     "in both directions",
     "in one direction only",
     "never",
     "only twice"
    ],
    "answer": 1,
    "why": "Directed edges are arrows: one direction only."
   },
   {
    "type": "mc",
    "ctx": "Trees vs graphs",
    "skill": "Evaluate",
    "q": "Which statement is TRUE?",
    "options": [
     "Every graph is a tree",
     "A tree is a graph, but not every graph is a tree",
     "Trees can contain cycles",
     "Graphs always have a root"
    ],
    "answer": 1,
    "why": "Trees are special graphs: connected, no loops, with a root."
   },
   {
    "type": "mc",
    "ctx": "Modelling",
    "skill": "Apply",
    "q": "A Facebook friendship (a request that must be accepted) is modelled as…",
    "options": [
     "a directed edge",
     "an undirected edge",
     "a weight",
     "a cycle"
    ],
    "answer": 1,
    "why": "Once accepted, both people are friends: a two-way (undirected) relationship."
   },
   {
    "type": "mc",
    "ctx": "Types",
    "skill": "Remember",
    "q": "Which graph connects every node directly to every other node?",
    "options": [
     "Complete",
     "Bipartite",
     "Acyclic",
     "Weighted"
    ],
    "answer": 0,
    "why": "In a complete graph every pair of nodes is joined by an edge."
   },
   {
    "type": "mc",
    "ctx": "Types",
    "skill": "Analyze",
    "q": "Edges carry numbers like distance, cost or capacity. This is a…",
    "options": [
     "Cyclic graph",
     "Weighted graph",
     "Bipartite graph",
     "Tree"
    ],
    "answer": 1,
    "why": "The numbers on the edges are called weights."
   },
   {
    "type": "mc",
    "ctx": "Types",
    "skill": "Analyze",
    "q": "Students and clubs: edges only join a student to a club, never student–student. This is a…",
    "options": [
     "Complete graph",
     "Bipartite graph",
     "Cyclic graph",
     "Mixed graph"
    ],
    "answer": 1,
    "why": "Two groups, and edges only connect nodes from different groups: bipartite."
   },
   {
    "type": "mc",
    "ctx": "Mixed",
    "skill": "Understand",
    "q": "A city map has one-way streets AND two-way streets. As a graph it is…",
    "options": [
     "a mixed graph",
     "a tree",
     "a complete graph",
     "impossible"
    ],
    "answer": 0,
    "why": "A graph with both directed and undirected edges is a mixed graph."
   }
  ],
  "endHTML": "<div class=\"recap\"><div><b>Graph</b>nodes + edges = relationships or paths</div><div><b>Directed / undirected</b>arrows one way vs two-way lines</div><div><b>Types</b>weighted, cyclic, acyclic, complete, bipartite</div><div><b>Trees vs graphs</b>a tree is a graph; graphs have no root, can have cycles</div></div>",
  "topic": "Graphs",
  "exit": {
   "q": "What is the difference between a directed and an undirected graph? Give one real-life example of each.",
   "placeholder": "In a directed graph...",
   "model": "In a directed graph the edges are arrows and can only be traversed in one direction, for example following an account that does not follow you back, or a one-way street. In an undirected graph the edges are two-way, for example a Facebook friendship or a two-way street."
  }
 }
};
