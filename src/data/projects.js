export const projectsData = [
  {
    id: "room-of-non-living-things",
    title: "Room of Non-Living Things — Autonomous Multi-Agent Environment",
    category: "Agentic AI",
    badge: "Agentic AI Application",
    status: "Flagship • Agentic AI",
    flagship: true,
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=900&auto=format&fit=crop",
    problem:
      "Traditional smart environments treat everyday objects as passive endpoints rather than autonomous entities capable of contextual reasoning and collaborative problem solving.",
    solution:
      "Built an interactive AI-powered environment where everyday non-living objects are modeled as independent intelligent agents with shared context, task reasoning, and inter-agent communication protocols.",
    features: [
      "Individual intelligent agent personas & localized context for everyday objects",
      "Agent-level task reasoning to interpret human requests and trigger coordinated responses",
      "Shared environment state & inter-agent communication bus",
      "Multi-agent orchestration enabling autonomous collaborative task execution",
    ],
    metrics: [
      { label: "Architecture", value: "Multi-Agent" },
      { label: "Core Pattern", value: "Shared Context" },
      { label: "Domain", value: "Agentic AI" },
    ],
    tags: [
      "Agentic AI",
      "Multi-Agent Systems",
      "Agent Orchestration",
      "Agent Communication",
      "LLMs",
      "Python",
    ],
    github: "https://github.com/HarshaAdapa7",
    architecture: {
      diagram:
        "Human Prompt ➔ Environment Context Router ➔ Object Agents (Agent A / B / C) ➔ Shared State & Inter-Agent Bus ➔ Orchestrator Reasoning Loop ➔ Coordinated Action Output",
      details: [
        "Context Layer: Maintains shared spatial and temporal memory across all object agents.",
        "Communication Protocol: Structured message passing allowing agents to negotiate and delegate sub-tasks.",
        "Task Execution: Tool-augmented LLM reasoning loops translating goals into concrete actions.",
      ],
    },
  },
  {
    id: "voice-of-store-engine",
    title: "Voice-of-Store Engine — Agentic Retail Intelligence Platform",
    category: "Agentic AI",
    badge: "Agentic AI Application",
    status: "Flagship • Agentic AI",
    flagship: true,
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=900&auto=format&fit=crop",
    problem:
      "Retail teams struggle to synthesize messy, multilingual, and code-mixed feedback scattered across customer reviews, in-app ratings, store notes, and support chats into timely operational fixes.",
    solution:
      "Designed an agentic retail intelligence platform powered by specialized collaborating AI agents for multilingual feedback parsing, issue classification, severity evaluation, evidence extraction, and automated escalation.",
    features: [
      "Handles multilingual and code-mixed retail feedback (reviews, ratings, store notes, support logs)",
      "Automated orchestration between specialized Analysis, Evidence, Severity, and Reporting agents",
      "Issue classification, severity scoring, and emerging operational trend detection",
      "Evidence-backed escalation reports for store and operations managers",
    ],
    metrics: [
      { label: "Input Streams", value: "4+ Channels" },
      { label: "Language Support", value: "Multilingual" },
      { label: "Pipeline", value: "Agentic Orchestration" },
    ],
    tags: [
      "Agentic AI",
      "Multi-Agent Orchestration",
      "LLMs",
      "NLP",
      "LangGraph",
      "Python",
      "RAG",
    ],
    github: "https://github.com/HarshaAdapa7",
    architecture: {
      diagram:
        "Multilingual Reviews / Notes / Chats ➔ Ingestion & Normalization ➔ Classifier Agent ➔ Evidence Evaluator Agent ➔ Severity & Trend Agent ➔ Escalation Report Generator",
      details: [
        "Multilingual NLP: Handles code-mixed customer feedback without losing operational intent.",
        "Agent Pipeline: Specialized agents verify root causes with supporting evidence quotes before escalating.",
        "Actionable Output: Surfaces severity levels and recurring store issues automatically.",
      ],
    },
  },
  {
    id: "ai-academic-operations",
    title: "AI Academic Operations Platform",
    category: "Full-Stack",
    badge: "Full-Stack Application",
    status: "In Active Development",
    flagship: false,
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=900&auto=format&fit=crop",
    problem:
      "Educational institutions face complex scheduling conflicts, manual timetable adjustments, and fragmented academic workflow management.",
    solution:
      "Developing a full-stack academic operations platform with structured relational database design, constraint-aware timetable management, and AI-assisted scheduling automation.",
    features: [
      "Institutional scheduling & academic workflow management module",
      "Relational database architecture handling faculty, room, and slot constraints",
      "Constraint validation engine preventing resource and time clashes",
      "AI-assisted scheduling exploration for automated academic operations",
    ],
    metrics: [
      { label: "Focus", value: "Constraint Scheduling" },
      { label: "Stack", value: "Full-Stack + AI" },
      { label: "Core", value: "Database Design" },
    ],
    tags: ["React.js", "Backend APIs", "Database Design", "Constraint Logic", "AI Automation"],
    github: "https://github.com/HarshaAdapa7",
    architecture: {
      diagram:
        "Admin & Faculty UI ➔ REST API Layer ➔ Constraint & Scheduling Solver ➔ AI Assistant Layer ➔ Relational Database (Timetables / Resources)",
      details: [
        "Schema Design: Normalized tables for courses, instructors, rooms, and conflict rules.",
        "Automation: Exploring intelligent heuristics and LLM-assisted workflow triggers.",
      ],
    },
  },
  {
    id: "smart-ai-traffic",
    title: "Smart AI Traffic Management System",
    category: "AI/ML & Data",
    badge: "AI/ML Project",
    status: "Completed",
    flagship: false,
    thumbnail: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=900&auto=format&fit=crop",
    problem:
      "Fixed-timer traffic signals amplify urban congestion, cause avoidable fuel waste, and delay priority vehicles during peak hours.",
    solution:
      "Built an intelligent AI-driven traffic management system applying computer vision and data-driven decision logic to optimize traffic flow across multi-lane intersections.",
    features: [
      "Real-time vehicle density analysis and queue-based lane monitoring",
      "Data-driven signal timing decision engine adapting to live traffic load",
      "4-way intersection simulation logic with emergency vehicle priority",
    ],
    metrics: [
      { label: "Logic", value: "Dynamic Queue" },
      { label: "Vision", value: "OpenCV / AI" },
      { label: "Mode", value: "4-Way Simulation" },
    ],
    tags: ["Python", "OpenCV", "Computer Vision", "AI/ML", "Decision Systems"],
    github: "https://github.com/HarshaAdapa7/Trafic-Management-System-",
    architecture: {
      diagram:
        "Traffic Feed ➔ Frame Extraction ➔ Vehicle Detection & Counting ➔ Queue Density Evaluator ➔ Dynamic Signal Optimizer ➔ Intersection Dashboard",
      details: [
        "Vision Engine: Contour and background subtraction tracking per-lane density.",
        "Decision Engine: Adaptive timing matrix recalculating signal allocation from live queue data.",
      ],
    },
  },
  {
    id: "fake-news-detector",
    title: "Fake News Detection & Classification System",
    category: "AI/ML & Data",
    badge: "NLP / ML Web App",
    status: "Live Production",
    flagship: false,
    thumbnail: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=900&auto=format&fit=crop",
    problem:
      "Rapid circulation of unverified digital articles makes manual fact-checking slow and error-prone.",
    solution:
      "Engineered an end-to-end NLP classification pipeline using TF-IDF n-gram vectorization and Linear SVM deployed as a live Streamlit web application.",
    features: [
      "NLP preprocessing pipeline (tokenization, stopword filtering, lemmatization)",
      "TF-IDF feature extraction paired with tuned Linear SVM classifier",
      "Live interactive Streamlit interface with prediction confidence readout",
    ],
    metrics: [
      { label: "Validation Accuracy", value: ">92%" },
      { label: "Deployment", value: "Render Live" },
      { label: "Model", value: "TF-IDF + SVM" },
    ],
    tags: ["Python", "NLP", "Scikit-learn", "SVM", "TF-IDF", "Streamlit"],
    demo: "https://news-detection-fake-real.onrender.com",
    github: "https://github.com/HarshaAdapa7/NEWS-DETECTION-FAKE-REAL-",
    architecture: {
      diagram:
        "News Article Text ➔ NLTK Cleaning & Lemmatization ➔ TF-IDF Vectorizer ➔ SVM Classifier ➔ Confidence Score ➔ Streamlit Web UI",
      details: [
        "Feature Pipeline: Unigram and bigram TF-IDF matrix construction.",
        "Production Hosting: Deployed live on Render for instant user testing.",
      ],
    },
  },
  {
    id: "arogya-mitra",
    title: "Arogya Mitra — Multilingual AI Health Assistant",
    category: "AI/ML & Data",
    badge: "Healthcare AI App",
    status: "Completed",
    flagship: false,
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=900&auto=format&fit=crop",
    problem:
      "Rural and non-English speaking patients lack immediate, localized medical triage guidance and nearby hospital discovery.",
    solution:
      "Built a voice-and-text healthcare assistance application powered by Azure Cognitive Services for multilingual speech recognition, symptom triage, medicine schedules, and nearby clinic lookup.",
    features: [
      "Multilingual speech-to-text and text-to-speech via Azure AI",
      "Symptom triage assistance and medicine reminder scheduling",
      "Geolocation-based nearby hospital and clinic discovery",
    ],
    metrics: [
      { label: "Modalities", value: "Voice & Text" },
      { label: "Cloud AI", value: "Azure Cognitive" },
      { label: "Frontend", value: "React" },
    ],
    tags: ["Azure AI", "Speech Recognition", "NLP", "React", "Healthcare Tech"],
    demo: "https://1drv.ms/v/c/11e9fc7af942e3f1/IQBW5KPC7IiNSoM1W-Bzxh1IAak3eFN8XW6L9Umr_sEjjZc",
    architecture: {
      diagram:
        "Voice / Text Input ➔ Azure Speech SDK ➔ Cognitive Services NLP Triage ➔ Hospital Geo Lookup ➔ Multilingual Audio/Text Response",
      details: [
        "Speech Pipeline: Azure Cognitive Speech SDK translating and transcribing regional patient queries.",
        "Location Engine: Coordinate-based lookup matching nearby clinics and hospitals.",
      ],
    },
  },
  {
    id: "blogging-platform",
    title: "Real-Time Social Blogging Platform",
    category: "Full-Stack",
    badge: "Full-Stack App",
    status: "Completed",
    flagship: false,
    thumbnail: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=900&auto=format&fit=crop",
    problem:
      "Content writers need live audience feedback and streamlined voice-assisted drafting tools in a modern full-stack workspace.",
    solution:
      "Created a full-stack social blogging platform with WebSocket live reader tracking, voice-to-text dictation, floating reactions, and JWT authentication.",
    features: [
      "Real-time WebSocket reader tracking & engagement animations",
      "Speech-to-text dictation support for faster content authoring",
      "JWT-authenticated REST APIs backed by MongoDB",
    ],
    metrics: [
      { label: "Real-Time", value: "WebSockets" },
      { label: "Auth", value: "JWT" },
      { label: "Stack", value: "MERN" },
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "WebSockets", "JWT"],
    github: "https://github.com/HarshaAdapa7/Blogging-Platform",
    architecture: {
      diagram:
        "React Client ➔ Express REST API + JWT Auth ➔ WebSocket Server ➔ MongoDB Persistence ➔ Speech Dictation API",
      details: [
        "Event Sync: Socket layer broadcasts live viewer count across active readers.",
      ],
    },
  },
  {
    id: "earthquake-analytics",
    title: "Global Earthquake Analytics Dashboard",
    category: "AI/ML & Data",
    badge: "Data Analytics",
    status: "Completed",
    flagship: false,
    thumbnail: "https://images.unsplash.com/photo-1508873696983-2df515122519?q=80&w=900&auto=format&fit=crop",
    problem:
      "Raw seismic event logs are dense and make regional magnitude and depth trends hard to interpret quickly.",
    solution:
      "Built interactive Power BI analytics dashboards with custom DAX measures, geospatial fault-line heatmaps, and depth-magnitude correlation visuals.",
    features: [
      "Global seismic heatmap with region and magnitude slicing",
      "Depth vs magnitude correlation plots and rolling averages via DAX",
      "Clean ETL pipeline normalizing coordinate and timestamp fields",
    ],
    metrics: [
      { label: "BI Tool", value: "Power BI" },
      { label: "Calculations", value: "Custom DAX" },
      { label: "Focus", value: "Geospatial EDA" },
    ],
    tags: ["Power BI", "DAX", "Data Analytics", "ETL", "Visualization"],
    demo: "https://drive.google.com/drive/folders/1qrqvhexYQeRKScBehFwiPXiQ6ZmkNppI",
    github: "https://github.com/HarshaAdapa7/Earth-Quake-Analysis",
    architecture: {
      diagram:
        "USGS Seismic Dataset ➔ ETL Cleaning ➔ Relational Data Model ➔ DAX Measures ➔ Interactive Power BI Report",
      details: [
        "Data Modeling: Structured star-schema model enabling millisecond cross-filtering.",
      ],
    },
  },
];
