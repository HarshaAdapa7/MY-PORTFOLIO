export const projectsData = [
  {
    id: "traffic-management",
    title: "AI-Powered Traffic Management System",
    category: "Featured AI Projects",
    status: "Production Prototype",
    flagship: true,
    thumbnail: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=800&auto=format&fit=crop",
    problem: "Static traffic signal timers cause severe gridlock, fuel wastage, and emergency response delays at dense Indian urban intersections.",
    solution: "Engineered a real-time computer vision system using OpenCV & queue-based simulation that dynamically calculates lane density and optimizes green-light timings for 4-way intersections.",
    features: [
      "Real-time vehicle counting and density calculation per lane",
      "Dynamic green-light timing algorithm reducing idle wait time",
      "4-way intersection matrix simulation logic",
      "Priority pathing algorithm for emergency vehicles (Ambulance/Fire)"
    ],
    metrics: [
      { label: "Cycle Recalculation", value: "Every 15s" },
      { label: "Intersection Simulation", value: "4-Way Matrix" },
      { label: "Vision Processing", value: "Real-time OpenCV" }
    ],
    tags: ["Python", "OpenCV", "Computer Vision", "AI Simulation", "Queue Matrix Logic"],
    github: "https://github.com/HarshaAdapa7/Trafic-Management-System-",
    architecture: {
      diagram: "Video Feed / Camera Input ➔ Frame Extraction ➔ OpenCV Contour & Vehicle Detection ➔ Lane Density Queue Evaluator ➔ Dynamic Timing Algorithm ➔ 4-Way Traffic Signal Controller UI",
      details: [
        "Vision Pipeline: Background subtraction & contour bounding boxes tracking vehicle flow.",
        "Signal Controller: Priority queue evaluation algorithm adjusting signal durations dynamically.",
        "Impact: Demonstrated significant wait-time reduction over fixed-timer models."
      ]
    }
  },
  {
    id: "fake-news-detector",
    title: "Fake News Detection & Classification System",
    category: "Featured AI Projects",
    status: "Production",
    thumbnail: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop",
    problem: "Rapid spread of misinformation on social networks creates social friction and requires fast, automated textual verification.",
    solution: "Developed an end-to-end NLP classification pipeline using TF-IDF n-gram vectorization and Support Vector Machine (SVM) binary classification deployed on Streamlit.",
    features: [
      "NLP text preprocessing: tokenization, stopword removal, lemmatization",
      "TF-IDF vectorizer capturing unigrams and bigrams",
      "Support Vector Machine (SVM) classifier with confidence probabilities",
      "Interactive Streamlit web interface for live article verification"
    ],
    metrics: [
      { label: "Model Validation Accuracy", value: ">92%" },
      { label: "Inference Latency", value: "<150ms" },
      { label: "Classifier", value: "Linear SVM" }
    ],
    tags: ["Python", "NLP", "Machine Learning", "scikit-learn", "SVM", "TF-IDF", "Streamlit"],
    demo: "https://news-detection-fake-real.onrender.com",
    github: "https://github.com/HarshaAdapa7/NEWS-DETECTION-FAKE-REAL-",
    architecture: {
      diagram: "Raw News Article ➔ Text Cleaning & Lemmatization ➔ TF-IDF Feature Matrix ➔ SVM Decision Function ➔ Confidence Score Calculation ➔ Streamlit Dashboard UI",
      details: [
        "Text Preprocessing: NLTK pipeline cleaning punctuation, stopwords, and stemming.",
        "Model Training: scikit-learn LinearSVC with hyperparameter tuning yielding >92% test accuracy.",
        "Deployment: Dockerized Streamlit interface deployed on cloud web service."
      ]
    }
  },
  {
    id: "arogya-mitra",
    title: "Arogya Mitra — Multilingual AI Health Assistant",
    category: "Featured AI Projects",
    status: "Production",
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
    problem: "Lack of immediate, localized medical triage advice and hospital navigation for non-English speaking and rural patients.",
    solution: "Architected a voice-and-text enabled healthcare assistant utilizing Azure Cognitive Services for multilingual speech recognition, symptom triage, and nearest hospital discovery.",
    features: [
      "Multilingual speech-to-text and text-to-speech using Azure AI",
      "Intelligent symptom triage engine with recommendation rules",
      "Geolocation-based hospital and clinic discovery",
      "Medicine reminder scheduling system"
    ],
    metrics: [
      { label: "Modalities", value: "Voice & Text" },
      { label: "Cloud Provider", value: "Microsoft Azure AI" },
      { label: "Interface", value: "React Web App" }
    ],
    tags: ["Azure AI", "Cognitive Services", "Speech Recognition", "NLP", "React", "Healthcare Tech"],
    demo: "https://1drv.ms/v/c/11e9fc7af942e3f1/IQBW5KPC7IiNSoM1W-Bzxh1IAak3eFN8XW6L9Umr_sEjjZc",
    architecture: {
      diagram: "User Voice/Text ➔ Azure Speech SDK ➔ Azure Cognitive Services NLP Intent Parsing ➔ Medical Triage Rules ➔ Geolocation Hospital API ➔ Multilingual Audio/Visual Response",
      details: [
        "Speech Engine: Azure Cognitive Speech SDK for real-time speech translation and transcription.",
        "Location Service: GPS coordinate mapping to verified regional hospital directories."
      ]
    }
  },
  {
    id: "blogging-platform",
    title: "Real-Time Collaborative Blogging Ecosystem",
    category: "Full-Stack Projects",
    status: "Production",
    thumbnail: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop",
    problem: "Modern content writers need real-time reader engagement feedback and voice dictation for faster article creation.",
    solution: "Engineered a full-stack social blogging platform with WebSocket live viewer tracking, floating clap reactions, voice-to-text dictation, and secure JWT authentication.",
    features: [
      "Real-time WebSocket reader count & interaction tracking",
      "AI voice dictation for rapid draft creation",
      "Floating applause animations & article bookmarking",
      "Secure JWT authentication with bcrypt password hashing"
    ],
    metrics: [
      { label: "Real-Time Protocol", value: "WebSockets" },
      { label: "Auth Protocol", value: "JWT Bearer" },
      { label: "Architecture", value: "REST + Socket.io" }
    ],
    tags: ["React", "Node.js", "Express.js", "WebSockets", "JWT", "MongoDB", "REST APIs"],
    github: "https://github.com/HarshaAdapa7/Blogging-Platform",
    architecture: {
      diagram: "React Client ➔ Node.js Express REST API ➔ JWT Auth Middleware ➔ WebSocket Server ➔ MongoDB Database ➔ Voice Dictation Web API",
      details: [
        "State Engine: WebSocket broadcasting live reader session updates across clients.",
        "Security: Token-based authentication with role separation and route guards."
      ]
    }
  },
  {
    id: "earthquake-analytics",
    title: "Global Seismic Trends & Earthquake Analytics",
    category: "Machine Learning Projects",
    status: "Production",
    thumbnail: "https://images.unsplash.com/photo-1508873696983-2df515122519?q=80&w=800&auto=format&fit=crop",
    problem: "Raw seismic sensor datasets are multi-dimensional and complex, making rapid geospatial pattern recognition difficult for emergency analysts.",
    solution: "Designed comprehensive analytical data models and interactive Power BI dashboards calculating rolling average magnitude, depth distribution, and fault line correlations.",
    features: [
      "Interactive global seismic heatmap with geospatial clustering",
      "Magnitude vs focal depth correlation scatter analysis",
      "Time-series trend forecasting across major fault lines",
      "Automated ETL data cleaning pipeline"
    ],
    metrics: [
      { label: "Data Source", value: "USGS Seismic" },
      { label: "Tooling", value: "Power BI & DAX" },
      { label: "Analytics", value: "Geospatial ETL" }
    ],
    tags: ["Power BI", "DAX", "Data Analytics", "Geospatial Analysis", "ETL"],
    demo: "https://drive.google.com/drive/folders/1qrqvhexYQeRKScBehFwiPXiQ6ZmkNppI",
    github: "https://github.com/HarshaAdapa7/Earth-Quake-Analysis",
    architecture: {
      diagram: "USGS Seismic Feed ➔ Python / Power Query ETL Cleaning ➔ Relational Data Model ➔ DAX Metric Calculation ➔ Interactive Visual Dashboard Reports",
      details: [
        "ETL Pipeline: Automated normalization resolving coordinate anomalies and timestamp formatting.",
        "Measures: Custom DAX formulas computing moving magnitude averages and risk classification."
      ]
    }
  },
  {
    id: "rag-doc-agent",
    title: "RAG Document Intelligence & Retrieval Agent",
    category: "Currently Building",
    status: "In Active Development",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    problem: "Enterprise teams struggle to query dense PDF documents accurately without hallucination or missing page citations.",
    solution: "Building a hybrid RAG (Retrieval-Augmented Generation) system utilizing LangChain, HuggingFace embeddings, ChromaDB vector store, and FastAPI with streaming responses.",
    features: [
      "Semantic chunking with metadata tracking (page, section)",
      "Dense vector embeddings indexed in ChromaDB local store",
      "Hybrid semantic + BM25 keyword retrieval",
      "FastAPI streaming endpoint returning answers with exact source citations"
    ],
    metrics: [
      { label: "Framework", value: "LangChain" },
      { label: "Vector DB", value: "ChromaDB" },
      { label: "Backend API", value: "FastAPI" }
    ],
    tags: ["FastAPI", "Python", "RAG", "LangChain", "ChromaDB", "Vector Databases", "LLMs"],
    github: "https://github.com/HarshaAdapa7",
    architecture: {
      diagram: "Document Ingestion ➔ Recursive Text Splitter ➔ HuggingFace Embeddings ➔ ChromaDB Vector Index ➔ LangChain Retrieval Chain ➔ LLM Response + Source Citations",
      details: [
        "Vector Engine: ChromaDB vector store with cosine distance scoring threshold.",
        "Backend: FastAPI async endpoints with streaming token generation."
      ]
    }
  },
  {
    id: "llm-code-assistant",
    title: "Multi-Agent Code Review & Security Inspector",
    category: "Currently Building",
    status: "Planned / Prototyping",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    problem: "Manual pull request reviews consume significant engineering time and frequently miss subtle security bugs or unhandled edge cases.",
    solution: "Designing a stateful multi-agent system powered by LangGraph that autonomously reviews code diffs, runs static linting checks, and generates unit tests for uncovered code paths.",
    features: [
      "Stateful multi-agent orchestration via LangGraph directed graphs",
      "Static code analysis & security vulnerability detection",
      "Automated unit test generation for uncovered paths",
      "GitHub PR Bot integration for automated feedback comments"
    ],
    metrics: [
      { label: "Agentic Framework", value: "LangGraph" },
      { label: "Execution", value: "Async Python" },
      { label: "Target", value: "CI/CD Automation" }
    ],
    tags: ["LangGraph", "AI Agents", "Python", "Docker", "LLMs", "FastAPI"],
    github: "https://github.com/HarshaAdapa7",
    architecture: {
      diagram: "GitHub Webhook ➔ Code Analyzer Agent ➔ Security Inspector Agent ➔ Test Generator Agent ➔ Supervisor Agent ➔ Automated PR Comment Bot",
      details: [
        "State Management: LangGraph state machine tracking agent execution steps and memory checkpoints."
      ]
    }
  }
];
